export type Role = "STUDENT" | "ADMIN";

export type ProfileLink = {
  website?: string;
  linkedin?: string;
  github?: string;
  scholar?: string;
  other?: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  link?: string;
  tags: string[];
};

export type ResearchItem = {
  title: string;
  summary: string;
  year?: string;
  link?: string;
};

export type ActivityItem = {
  title: string;
  description?: string;
};

export type ProfileVisibility = {
  email: boolean;
  location: boolean;
  school: boolean;
  links: boolean;
};

export type UserRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: Role;
  createdAt: string;
};

export type ProfileRecord = {
  id: string;
  userId: string;
  slug: string;
  fullName: string;
  headline: string;
  location: string;
  school: string;
  grade: string;
  bio: string;
  researchSummary: string;
  links: ProfileLink;
  skills: string[];
  projects: ProjectItem[];
  research: ResearchItem[];
  activities: ActivityItem[];
  avatarHue: number;
  featured: boolean;
  consentGiven: boolean;
  consentAt: string | null;
  consentVersion: string | null;
  guardianAttested: boolean;
  visibility: ProfileVisibility;
  published: boolean;
  publishedAt: string | null;
  searchText: string;
  aiModel: string | null;
  aiGeneratedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type DraftRecord = {
  id: string;
  userId: string;
  data: unknown;
  model: string;
  createdAt: string;
};

export type UploadRecord = {
  id: string;
  userId: string;
  filename: string;
  mimeType: string;
  size: number;
  blobUrl: string | null;
  extractedText: string;
  status: "PROCESSING" | "READY" | "FAILED";
  error: string | null;
  createdAt: string;
};

export type Database = {
  version: 1;
  users: UserRecord[];
  profiles: ProfileRecord[];
  drafts: DraftRecord[];
  uploads: UploadRecord[];
};

export type PublicProfile = {
  slug: string;
  fullName: string;
  headline: string;
  location: string;
  school: string;
  grade: string;
  bio: string;
  researchSummary: string;
  links: ProfileLink;
  skills: string[];
  projects: ProjectItem[];
  research: ResearchItem[];
  activities: ActivityItem[];
  avatarHue: number;
  featured: boolean;
  publishedAt: string | null;
  updatedAt: string;
};
