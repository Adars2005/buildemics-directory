"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/session";
import { extractProfileFromText } from "@/lib/ai";
import { profileDraftSchema, publishSchema } from "@/lib/validators";
import { getLatestDraft, publishProfile, saveDraft, saveUpload, setPublished, updateVisibility } from "@/lib/store";
import { put } from "@vercel/blob";

export type ProfileActionState = { error?: string; success?: string };

function rethrowNext(e: unknown) {
  if (e && typeof e === "object" && "digest" in e && typeof (e as { digest?: unknown }).digest === "string" && (e as { digest: string }).digest.startsWith("NEXT_REDIRECT")) throw e;
}

function normalizeText(input: string) {
  return input.replace(/\u0000/g, "").replace(/\r\n/g, "\n").trim();
}

async function extractPdf(buffer: ArrayBuffer) {
  const { extractText, getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const result = await extractText(pdf, { mergePages: true });
  const text = Array.isArray(result.text) ? result.text.join("\n") : result.text;
  return normalizeText(text || "");
}

async function persistUpload(userId: string, file: File, text: string, status: "READY" | "FAILED", error?: string) {
  const id = `upl_${crypto.randomUUID()}`;
  let blobUrl: string | null = null;
  if (process.env.BLOB_STORE_ID && status === "READY") {
    try {
      const blob = await put(`buildemics/uploads/${userId}/${id}-${file.name}`, file, {
        access: "private",
        allowOverwrite: true,
        contentType: file.type || "application/octet-stream",
        addRandomSuffix: false,
      });
      blobUrl = blob.url;
    } catch (e) {
      console.error("Resume blob upload failed", e);
    }
  }
  await saveUpload({
    id,
    userId,
    filename: file.name,
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    blobUrl,
    extractedText: text.slice(0, 20000),
    status,
    error: error || null,
    createdAt: new Date().toISOString(),
  });
}

export async function uploadResumeAction(_prev: ProfileActionState, formData: FormData): Promise<ProfileActionState> {
  let session;
  try {
    session = await requireUser();
  } catch {
    return { error: "Please sign in again." };
  }
  const file = formData.get("resume");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF or text resume to upload." };
  if (file.size > 5 * 1024 * 1024) return { error: "Please upload a file smaller than 5 MB." };

  const allowed = file.type.includes("pdf") || file.type.startsWith("text/") || /\.(pdf|txt|md)$/i.test(file.name);
  if (!allowed) return { error: "Upload a PDF, TXT, or Markdown file." };

  try {
    const buffer = await file.arrayBuffer();
    let text = "";
    if (file.type.includes("pdf") || /\.pdf$/i.test(file.name)) {
      text = await extractPdf(buffer);
    } else {
      text = normalizeText(new TextDecoder().decode(buffer));
    }
    if (text.length < 80) {
      await persistUpload(session.userId, file, text, "FAILED", "Could not extract enough text.");
      return { error: "We could not read enough text from that file. Try a text-based PDF or paste your resume text below." };
    }
    await persistUpload(session.userId, file, text, "READY");
    const { data, model } = await extractProfileFromText(text);
    await saveDraft(session.userId, data, model);
    revalidatePath("/dashboard");
    redirect("/dashboard/profile?draft=ready");
  } catch (e) {
    rethrowNext(e);
    console.error(e);
    return { error: "Something went wrong while reading that file. Try again or paste the text instead." };
  }
}

export async function extractTextAction(_prev: ProfileActionState, formData: FormData): Promise<ProfileActionState> {
  let session;
  try {
    session = await requireUser();
  } catch {
    return { error: "Please sign in again." };
  }
  const raw = String(formData.get("resumeText") || "");
  if (raw.trim().length < 80) return { error: "Paste at least a few lines of resume or bio text." };
  try {
    const { data, model } = await extractProfileFromText(normalizeText(raw));
    await saveDraft(session.userId, data, model);
    revalidatePath("/dashboard");
    redirect("/dashboard/profile?draft=ready");
  } catch (e) {
    rethrowNext(e);
    return { error: "We could not draft a profile from that text. Please try again." };
  }
}

function parseList(value: FormDataEntryValue | null) {
  return String(value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 24);
}

function parseJson(value: FormDataEntryValue | null, fallback: unknown) {
  try {
    return JSON.parse(String(value || ""));
  } catch {
    return fallback;
  }
}

export async function publishProfileAction(prev: ProfileActionState, formData: FormData): Promise<ProfileActionState> {
  let session;
  try {
    session = await requireUser();
  } catch {
    return { error: "Please sign in again." };
  }

  const raw = {
    fullName: String(formData.get("fullName") || ""),
    headline: String(formData.get("headline") || ""),
    location: String(formData.get("location") || ""),
    school: String(formData.get("school") || ""),
    grade: String(formData.get("grade") || ""),
    bio: String(formData.get("bio") || ""),
    researchSummary: String(formData.get("researchSummary") || ""),
    links: {
      website: String(formData.get("website") || ""),
      linkedin: String(formData.get("linkedin") || ""),
      github: String(formData.get("github") || ""),
      scholar: String(formData.get("scholar") || ""),
      other: String(formData.get("other") || ""),
    },
    skills: parseList(formData.get("skills")),
    projects: parseJson(formData.get("projectsJson"), []),
    research: parseJson(formData.get("researchJson"), []),
    activities: parseJson(formData.get("activitiesJson"), []),
    confidence: "high" as const,
    consentGiven: formData.get("consentGiven") === "on",
    guardianAttested: formData.get("guardianAttested") === "on",
    consentVersion: "v1",
  };

  const parsed = publishSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message || "Check the highlighted fields.";
    return { error: first };
  }
  if (!raw.consentGiven) return { error: "Please confirm consent before publishing." };
  if (!raw.guardianAttested) return { error: "Please confirm the guardian/parent attestation." };

  const { consentGiven, guardianAttested, consentVersion, ...profileData } = parsed.data;
  try {
    const visibility = {
      email: false,
      location: formData.get("showLocation") === "on",
      school: formData.get("showSchool") === "on",
      links: formData.get("showLinks") === "on",
    };
    const profile = await publishProfile(session.userId, profileDraftSchema.parse(profileData), {
      consentVersion,
      guardianAttested,
      visibility,
    });
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/students/${profile.slug}`);
    revalidatePath("/dashboard");
    redirect(`/students/${profile.slug}?published=1`);
  } catch (e) {
    rethrowNext(e);
    console.error(e);
    return { error: "Could not publish your profile. Please try again." };
  }
}

export async function updateVisibilityAction(formData: FormData) {
  const session = await requireUser();
  const visibility = {
    email: false,
    location: formData.get("showLocation") === "on",
    school: formData.get("showSchool") === "on",
    links: formData.get("showLinks") === "on",
  };
  await updateVisibility(session.userId, visibility);
  revalidatePath("/dashboard/settings");
  revalidatePath(`/students`);
}

export async function togglePublishedAction(formData: FormData) {
  const session = await requireUser();
  const published = formData.get("published") === "true";
  await setPublished(session.userId, published);
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
}

export async function getDraftForEdit(userId: string) {
  const draft = await getLatestDraft(userId);
  if (!draft) return null;
  const parsed = profileDraftSchema.safeParse(draft.data);
  return parsed.success ? parsed.data : null;
}

