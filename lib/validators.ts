import { z } from "zod";

export const linkSchema = z.object({
  website: z.string().url().or(z.literal("")).optional(),
  linkedin: z.string().url().or(z.literal("")).optional(),
  github: z.string().url().or(z.literal("")).optional(),
  scholar: z.string().url().or(z.literal("")).optional(),
  other: z.string().url().or(z.literal("")).optional(),
});

export const projectSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(600),
  link: z.string().url().or(z.literal("")).optional(),
  tags: z.array(z.string().min(1).max(40)).max(8).default([]),
});

export const researchSchema = z.object({
  title: z.string().min(1).max(160),
  summary: z.string().min(1).max(800),
  year: z.string().max(12).optional(),
  link: z.string().url().or(z.literal("")).optional(),
});

export const activitySchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(400).optional().default(""),
});

export const profileDraftSchema = z.object({
  fullName: z.string().min(2).max(100),
  headline: z.string().min(2).max(140),
  location: z.string().max(120).optional().default(""),
  school: z.string().max(140).optional().default(""),
  grade: z.string().max(60).optional().default(""),
  bio: z.string().min(20).max(1200),
  researchSummary: z.string().max(1200).optional().default(""),
  links: linkSchema.default({}),
  skills: z.array(z.string().min(1).max(40)).max(24).default([]),
  projects: z.array(projectSchema).max(8).default([]),
  research: z.array(researchSchema).max(8).default([]),
  activities: z.array(activitySchema).max(12).default([]),
  confidence: z.enum(["low", "medium", "high"]).optional().default("medium"),
});

export type ProfileDraftData = z.infer<typeof profileDraftSchema>;

export const publishSchema = profileDraftSchema.extend({
  consentGiven: z.literal(true, { error: "Consent is required before publishing." }),
  guardianAttested: z.literal(true, { error: "Guardian/parent attestation is required." }),
  consentVersion: z.string().default("v1"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const signupSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});
