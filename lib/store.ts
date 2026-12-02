import bcrypt from "bcryptjs";
import type {
  Database,
  DraftRecord,
  ProfileRecord,
  PublicProfile,
  UploadRecord,
  UserRecord,
} from "./types";
import { seedProfiles } from "./seed-data";
import type { ProfileDraftData } from "./validators";
import { slugify, truncate } from "./utils";

const DB_KEY = "buildemics/db.json";
const LOCAL_DB = ".data/db.json";
const DB_VERSION = 1 as const;

const emptyDatabase = (): Database => ({
  version: DB_VERSION,
  users: [],
  profiles: [],
  drafts: [],
  uploads: [],
});

function makeSearchText(p: ProfileRecord) {
  return [
    p.fullName,
    p.headline,
    p.bio,
    p.researchSummary,
    p.location,
    p.school,
    p.grade,
    ...p.skills,
    ...p.projects.flatMap((x) => [x.title, x.description, ...x.tags]),
    ...p.research.flatMap((x) => [x.title, x.summary, x.year || ""]),
    ...p.activities.flatMap((x) => [x.title, x.description || ""]),
  ]
    .join(" ")
    .toLowerCase();
}

async function readLocal(): Promise<Database | null> {
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const file = path.join(process.cwd(), LOCAL_DB);
    const text = await fs.readFile(file, "utf8");
    return JSON.parse(text) as Database;
  } catch {
    return null;
  }
}

async function writeLocal(db: Database) {
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, "db.json"), JSON.stringify(db, null, 2), "utf8");
  } catch (e) {
    console.error("Local DB write failed", e);
  }
}

async function readBlob(): Promise<Database | null> {
  try {
    const { get } = await import("@vercel/blob");
    const result = await get(DB_KEY, { access: "private", useCache: false });
    if (!result) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as Database;
  } catch (e) {
    console.error("Blob DB read failed", e);
    throw e;
  }
}

async function writeBlob(db: Database) {
  const { put } = await import("@vercel/blob");
  await put(DB_KEY, JSON.stringify(db), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
    addRandomSuffix: false,
  });
}

export async function readDatabase(): Promise<Database> {
  const useBlob = Boolean(process.env.BLOB_STORE_ID);
  let db = useBlob ? await readBlob() : await readLocal();
  if (!db || !Array.isArray(db.users)) {
    db = await createSeedDatabase();
    await saveDatabase(db);
  }
  return db;
}

export async function saveDatabase(db: Database) {
  if (process.env.BLOB_STORE_ID) await writeBlob(db);
  else await writeLocal(db);
}

let writeQueue: Promise<unknown> = Promise.resolve();

export async function mutateDatabase<T>(fn: (db: Database) => Promise<T> | T): Promise<T> {
  const run = writeQueue.then(async () => {
    const db = await readDatabase();
    const result = await fn(db);
    await saveDatabase(db);
    return result;
  });
  writeQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function createSeedDatabase(): Promise<Database> {
  const now = new Date().toISOString();
  const demoHash = await bcrypt.hash(process.env.DEMO_STUDENT_PASSWORD || "BuildemicsDemo!2026", 10);
  const adminHash = await bcrypt.hash(
    process.env.SEED_ADMIN_PASSWORD || "local-admin-dev-only-change-me",
    10,
  );
  const otherHash = await bcrypt.hash("disabled-seed-account-" + Math.random(), 10);

  const users: UserRecord[] = [];
  const profiles: ProfileRecord[] = [];

  seedProfiles.forEach((p, index) => {
    const userId = `usr_${p.slug}`;
    const profileId = `prof_${p.slug}`;
    users.push({
      id: userId,
      email: p.email,
      name: p.name,
      passwordHash: p.email === "demo@buildemics.local" ? demoHash : otherHash,
      role: "STUDENT",
      createdAt: now,
    });
    profiles.push({
      id: profileId,
      userId,
      slug: p.slug || slugify(p.fullName),
      fullName: p.fullName,
      headline: p.headline,
      location: p.location,
      school: p.school,
      grade: p.grade,
      bio: p.bio,
      researchSummary: p.researchSummary,
      links: p.links,
      skills: p.skills,
      projects: p.projects,
      research: p.research,
      activities: p.activities,
      avatarHue: p.avatarHue,
      featured: p.featured,
      consentGiven: p.consentGiven,
      consentAt: p.consentAt,
      consentVersion: p.consentVersion,
      guardianAttested: p.guardianAttested,
      visibility: p.visibility,
      published: p.published,
      publishedAt: p.publishedAt,
      searchText: "",
      aiModel: p.aiModel,
      aiGeneratedAt: p.aiGeneratedAt,
      createdAt: p.publishedAt || now,
      updatedAt: p.publishedAt || now,
    });
    const last = profiles[profiles.length - 1];
    last.searchText = makeSearchText(last);
  });

  users.push({
    id: "usr_admin",
    email: process.env.SEED_ADMIN_EMAIL || "admin@buildemics.local",
    name: "Buildemics Admin",
    passwordHash: adminHash,
    role: "ADMIN",
    createdAt: now,
  });

  return { version: DB_VERSION, users, profiles, drafts: [], uploads: [] };
}

export function toPublicProfile(p: ProfileRecord): PublicProfile {
  return {
    slug: p.slug,
    fullName: p.fullName,
    headline: p.headline,
    location: p.visibility.location ? p.location : "",
    school: p.visibility.school ? p.school : "",
    grade: p.visibility.school ? p.grade : "",
    bio: p.bio,
    researchSummary: p.researchSummary,
    links: p.visibility.links ? p.links : {},
    skills: p.skills,
    projects: p.projects,
    research: p.research,
    activities: p.activities,
    avatarHue: p.avatarHue,
    featured: p.featured,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
  };
}

export async function findUserByEmail(email: string) {
  const db = await readDatabase();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim()) || null;
}

export async function findUserById(id: string) {
  const db = await readDatabase();
  return db.users.find((u) => u.id === id) || null;
}

export async function createUser(input: { name: string; email: string; passwordHash: string }) {
  return mutateDatabase((db) => {
    const email = input.email.toLowerCase().trim();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error("An account with this email already exists.");
    }
    const user: UserRecord = {
      id: `usr_${crypto.randomUUID()}`,
      name: input.name.trim(),
      email,
      passwordHash: input.passwordHash,
      role: "STUDENT",
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    return user;
  });
}

export async function getProfileByUserId(userId: string) {
  const db = await readDatabase();
  return db.profiles.find((p) => p.userId === userId) || null;
}

export async function getPublishedProfileBySlug(slug: string) {
  const db = await readDatabase();
  return db.profiles.find((p) => p.slug === slug && p.published) || null;
}

export async function getProfileById(id: string) {
  const db = await readDatabase();
  return db.profiles.find((p) => p.id === id) || null;
}

export type DirectoryQuery = {
  q?: string;
  skill?: string;
  focus?: string;
  sort?: string;
};

export async function listPublishedProfiles(query: DirectoryQuery = {}) {
  const db = await readDatabase();
  const q = (query.q || "").trim().toLowerCase();
  let items = db.profiles.filter((p) => p.published);

  if (q) {
    const terms = q.split(/\s+/).filter(Boolean);
    items = items.filter((p) => terms.every((t) => p.searchText.includes(t)));
  }
  if (query.skill && query.skill !== "all") {
    items = items.filter((p) => p.skills.some((s) => s.toLowerCase() === query.skill!.toLowerCase()));
  }
  if (query.focus === "research") {
    items = items.filter((p) => p.researchSummary || p.research.length > 0);
  }
  if (query.focus === "projects") {
    items = items.filter((p) => p.projects.length > 0);
  }

  const sort = query.sort || "featured";
  items = [...items].sort((a, b) => {
    if (sort === "az") return a.fullName.localeCompare(b.fullName);
    if (sort === "new") return (b.publishedAt || "").localeCompare(a.publishedAt || "");
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (b.publishedAt || "").localeCompare(a.publishedAt || "");
  });
  return items;
}

export async function directoryStats() {
  const db = await readDatabase();
  const published = db.profiles.filter((p) => p.published);
  return {
    students: published.length,
    researchers: published.filter((p) => p.researchSummary || p.research.length > 0).length,
    projects: published.reduce((sum, p) => sum + p.projects.length, 0),
    schools: new Set(published.map((p) => p.school).filter(Boolean)).size,
  };
}

export async function listAllSkills() {
  const db = await readDatabase();
  const counts = new Map<string, number>();
  db.profiles.filter((p) => p.published).forEach((p) => p.skills.forEach((s) => counts.set(s, (counts.get(s) || 0) + 1)));
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));
}

export async function saveDraft(userId: string, data: ProfileDraftData, model: string): Promise<DraftRecord> {
  return mutateDatabase((db) => {
    const draft: DraftRecord = {
      id: `draft_${crypto.randomUUID()}`,
      userId,
      data,
      model,
      createdAt: new Date().toISOString(),
    };
    db.drafts = db.drafts.filter((d) => d.userId !== userId);
    db.drafts.push(draft);
    return draft;
  });
}

export async function getLatestDraft(userId: string): Promise<DraftRecord | null> {
  const db = await readDatabase();
  return db.drafts.filter((d) => d.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0] || null;
}

export async function saveUpload(upload: UploadRecord) {
  return mutateDatabase((db) => {
    db.uploads.push(upload);
    return upload;
  });
}

export async function listUploads(userId: string) {
  const db = await readDatabase();
  return db.uploads.filter((u) => u.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function publishProfile(
  userId: string,
  data: ProfileDraftData,
  opts: { consentVersion: string; guardianAttested: boolean; visibility?: ProfileRecord["visibility"] },
) {
  return mutateDatabase((db) => {
    const user = db.users.find((u) => u.id === userId);
    if (!user) throw new Error("User not found.");
    const now = new Date().toISOString();
    let profile = db.profiles.find((p) => p.userId === userId);
    const baseSlug = slugify(data.fullName);
    let slug = profile?.slug || baseSlug;
    if (!profile) {
      const taken = new Set(db.profiles.map((p) => p.slug));
      let suffix = 2;
      while (taken.has(slug)) slug = `${baseSlug}-${suffix++}`;
    }
    const existingVisibility = profile?.visibility || { email: false, location: true, school: true, links: true };
    const next: ProfileRecord = {
      id: profile?.id || `prof_${crypto.randomUUID()}`,
      userId,
      slug,
      fullName: data.fullName,
      headline: data.headline,
      location: data.location || "",
      school: data.school || "",
      grade: data.grade || "",
      bio: data.bio,
      researchSummary: data.researchSummary || "",
      links: data.links || {},
      skills: data.skills || [],
      projects: data.projects || [],
      research: data.research || [],
      activities: data.activities || [],
      avatarHue: profile?.avatarHue ?? Math.floor(Math.random() * 100) + 220,
      featured: profile?.featured ?? false,
      consentGiven: true,
      consentAt: now,
      consentVersion: opts.consentVersion,
      guardianAttested: opts.guardianAttested,
      visibility: opts.visibility || existingVisibility,
      published: true,
      publishedAt: profile?.publishedAt || now,
      searchText: "",
      aiModel: profile?.aiModel || "manual",
      aiGeneratedAt: profile?.aiGeneratedAt || now,
      createdAt: profile?.createdAt || now,
      updatedAt: now,
    };
    next.searchText = makeSearchText(next);
    if (profile) {
      const index = db.profiles.findIndex((p) => p.id === profile!.id);
      db.profiles[index] = next;
    } else {
      db.profiles.push(next);
    }
    db.drafts = db.drafts.filter((d) => d.userId !== userId);
    return next;
  });
}

export async function updateVisibility(userId: string, visibility: ProfileRecord["visibility"]) {
  return mutateDatabase((db) => {
    const profile = db.profiles.find((p) => p.userId === userId);
    if (!profile) throw new Error("No profile yet.");
    profile.visibility = visibility;
    profile.updatedAt = new Date().toISOString();
    profile.searchText = makeSearchText(profile);
    return profile;
  });
}

export async function setPublished(userId: string, published: boolean) {
  return mutateDatabase((db) => {
    const profile = db.profiles.find((p) => p.userId === userId);
    if (!profile) throw new Error("No profile yet.");
    profile.published = published;
    profile.updatedAt = new Date().toISOString();
    return profile;
  });
}

export async function setFeatured(profileId: string, featured: boolean) {
  return mutateDatabase((db) => {
    const profile = db.profiles.find((p) => p.id === profileId);
    if (!profile) throw new Error("Profile not found.");
    profile.featured = featured;
    profile.updatedAt = new Date().toISOString();
    return profile;
  });
}

export async function adminOverview() {
  const db = await readDatabase();
  const sorted = [...db.profiles].sort((a, b) => Number(b.featured) - Number(a.featured) || a.fullName.localeCompare(b.fullName));
  return {
    users: db.users,
    profiles: sorted,
    uploads: db.uploads,
    drafts: db.drafts,
    counts: {
      students: db.profiles.length,
      published: db.profiles.filter((p) => p.published).length,
      featured: db.profiles.filter((p) => p.featured).length,
      uploads: db.uploads.length,
    },
  };
}

export function profileSummary(p: ProfileRecord) {
  return truncate(p.bio || p.headline, 170);
}
