import { generateText } from "ai";
import { gateway } from "@ai-sdk/gateway";
import { profileDraftSchema, type ProfileDraftData } from "./validators";

const SYSTEM = `You extract a structured student public profile from resume/CV text. Return ONLY valid JSON matching this shape (no markdown): { fullName, headline, location, school, grade, bio, researchSummary, links:{website,linkedin,github,scholar,other}, skills[], projects[{title,description,link,tags[]}], research[{title,summary,year,link}], activities[{title,description}], confidence:"low"|"medium"|"high" }.
Rules: never invent facts. If unknown use empty strings/arrays. bio 60-220 words, third-person, professional, student-appropriate. skills 6-16 specific skills. projects/research max 5 items if present. No private contact info in output (no email/phone).`;

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function arrayValue(value: unknown) {
  return Array.isArray(value) ? value : [];
}

function normalizeModelDraft(input: unknown) {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, any>;
  const links = (raw.links && typeof raw.links === "object" ? raw.links : {}) as Record<string, unknown>;
  return {
    fullName: stringValue(raw.fullName),
    headline: stringValue(raw.headline),
    location: stringValue(raw.location),
    school: stringValue(raw.school),
    grade: stringValue(raw.grade),
    bio: stringValue(raw.bio),
    researchSummary: stringValue(raw.researchSummary),
    links: {
      website: stringValue(links.website),
      linkedin: stringValue(links.linkedin),
      github: stringValue(links.github),
      scholar: stringValue(links.scholar),
      other: stringValue(links.other),
    },
    skills: arrayValue(raw.skills)
      .map(stringValue)
      .filter(Boolean)
      .slice(0, 24),
    projects: arrayValue(raw.projects)
      .map((item) => {
        const project = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
        return {
          title: stringValue(project.title),
          description: stringValue(project.description),
          link: stringValue(project.link),
          tags: arrayValue(project.tags).map(stringValue).filter(Boolean).slice(0, 8),
        };
      })
      .filter((item) => item.title && item.description)
      .slice(0, 8),
    research: arrayValue(raw.research)
      .map((item) => {
        const entry = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
        return {
          title: stringValue(entry.title),
          summary: stringValue(entry.summary),
          year: stringValue(entry.year),
          link: stringValue(entry.link),
        };
      })
      .filter((item) => item.title && item.summary)
      .slice(0, 8),
    activities: arrayValue(raw.activities)
      .map((item) => {
        const activity = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
        return {
          title: stringValue(activity.title),
          description: stringValue(activity.description),
        };
      })
      .filter((item) => item.title)
      .slice(0, 12),
    confidence: ["low", "medium", "high"].includes(String(raw.confidence))
      ? (String(raw.confidence) as "low" | "medium" | "high")
      : "medium",
  };
}

function parseModelJson(out: string) {
  const cleaned = out
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  const raw = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(cleaned);
  return profileDraftSchema.safeParse(normalizeModelDraft(raw));
}

async function compatibleDraft(opts: {
  url: string;
  model: string;
  label: string;
  headers?: Record<string, string>;
  text: string;
}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(opts.url, {
      method: "POST",
      headers: { "content-type": "application/json", ...opts.headers },
      body: JSON.stringify({
        model: opts.model,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: `Extract the profile from this resume text:\n\n${opts.text}` },
        ],
        temperature: 0.15,
        max_tokens: 3000,
        response_format: { type: "json_object" },
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`${opts.label} ${response.status}`);
    const json = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const out = json.choices?.[0]?.message?.content || "";
    if (!out.trim()) throw new Error(`${opts.label} returned empty content`);
    const parsed = parseModelJson(out);
    if (!parsed.success) throw new Error(`${opts.label} returned an invalid profile shape`);
    return { parsed: parsed.data, model: `${opts.label}/${opts.model}` };
  } finally {
    clearTimeout(timer);
  }
}

async function ovhDraft(text: string) {
  const models = (
    process.env.OVH_AI_MODELS ||
    process.env.OVH_AI_MODEL ||
    "gpt-oss-20b,Qwen3.5-9B"
  )
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  let lastError: unknown;
  for (const model of models) {
    try {
      return await compatibleDraft({
        url:
          process.env.OVH_AI_BASE_URL ||
          "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
        model,
        label: "ovh",
        text,
      });
    } catch (error) {
      lastError = error;
      // Quotas are per model and reasoning models can occasionally return no
      // content when they exhaust their token budget. Try the next model.
    }
  }
  throw lastError;
}

async function pollinationsDraft(text: string) {
  return compatibleDraft({
    url: "https://text.pollinations.ai/openai",
    model: process.env.POLLINATIONS_MODEL || "openai-fast",
    label: "pollinations",
    text,
  });
}

export async function extractProfileFromText(text: string): Promise<{ data: ProfileDraftData; model: string; usedAI: boolean }> {
  const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY;
  const cleaned = text.replace(/\u0000/g, "").slice(0, 60000);

  // Primary: OVHcloud AI Endpoints. Anonymous access is free, EU-hosted, and
  // OVH states prompts are not stored or used for training.
  try {
    const result = await ovhDraft(cleaned);
    return { data: result.parsed, model: result.model, usedAI: true };
  } catch (e) {
    console.warn("OVH AI endpoint unavailable, trying next provider:", e instanceof Error ? e.message : e);
  }

  // Optional paid/credit-backed Vercel AI Gateway.
  if (apiKey && process.env.AI_GATEWAY_ENABLED !== "false") {
    try {
      const modelId = process.env.AI_MODEL || "openai/gpt-4o-mini";
      const { text: out } = await generateText({
        model: gateway(modelId as any),
        system: SYSTEM,
        prompt: `Extract the profile from this text:\n\n${cleaned}`,
        maxOutputTokens: 2200,
      });
      const parsed = parseModelJson(out);
      if (parsed.success) return { data: parsed.data, model: modelId, usedAI: true };
    } catch (e) {
      console.warn("AI Gateway unavailable, trying fallback model:", e instanceof Error ? e.message : e);
    }
  }

  // Last networked fallback. Anonymous Pollinations is rate-limited, so it runs
  // only after the primary provider fails.
  try {
    const result = await pollinationsDraft(cleaned);
    return { data: result.parsed, model: result.model, usedAI: true };
  } catch (e) {
    console.error("Fallback LLM failed; using local heuristic:", e instanceof Error ? e.message : e);
  }

  return { data: heuristicExtract(cleaned), model: "local-heuristic-v1", usedAI: false };
}

function heuristicExtract(text: string): ProfileDraftData {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fullText = text;
  const email = fullText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "";
  const linkedin = fullText.match(/https?:\/\/(www\.)?linkedin\.com\/[^\s)]+/i)?.[0] || "";
  const github = fullText.match(/https?:\/\/(www\.)?github\.com\/[^\s)]+/i)?.[0] || "";
  const website = fullText.match(/https?:\/\/(?!www\.linkedin|github)[^\s)]+/i)?.[0] || "";
  const nameGuess = lines.find(l => l.length > 2 && l.length < 60 && !/@/.test(l) && !/http/i.test(l) && /^[A-Z]/.test(l)) || "Student Name";

  const skillBank = ["Python","Java","JavaScript","TypeScript","React","Next.js","Node.js","HTML","CSS","SQL","PostgreSQL","Machine Learning","Deep Learning","Data Analysis","Statistics","Research","Writing","Public Speaking","Leadership","Teamwork","Biology","Chemistry","Physics","Mathematics","Calculus","Environmental Science","Climate","Robotics","Arduino","Design","Figma","Git","C++","C#"];
  const foundSkills = skillBank.filter(s => new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g,"\\")}\b`, "i").test(fullText)).slice(0, 12);

  const schoolMatch = fullText.match(/(?:school|high school|college|university|institute)[^\n]{0,80}/i)?.[0]?.slice(0, 140) || "";
  const gradeMatch = fullText.match(/(?:grade|class|year)\s*[:\-]?\s*([0-9]{1,2}(?:st|nd|rd|th)?|[A-Z0-9 ]{1,20})/i)?.[1] || "";

  const bio = `${nameGuess} is a motivated student exploring academic interests and hands-on projects. This profile was drafted from uploaded resume text and should be reviewed for accuracy before publishing.`;

  return {
    fullName: nameGuess.slice(0, 100),
    headline: "Student researcher and learner",
    location: "",
    school: schoolMatch.replace(/^(school|high school|college|university|institute)[^\w]*/i, "").trim().slice(0, 140) || "",
    grade: gradeMatch.slice(0, 60),
    bio,
    researchSummary: /research|paper|study|journal|lab/i.test(fullText) ? "Research interests and activities mentioned in uploaded materials. Please review and refine this summary." : "",
    links: { linkedin, github, website, scholar: "", other: "" },
    skills: foundSkills.length ? foundSkills : ["Learning", "Problem Solving", "Communication"],
    projects: [],
    research: [],
    activities: [],
    confidence: "low",
  };
}
