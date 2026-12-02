import { listPublishedProfiles, toPublicProfile } from "@/lib/store";
import { absoluteUrl, formatDate, truncate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const profiles = (await listPublishedProfiles()).map(toPublicProfile);
  const lines = [
    "# Buildemics Student Directory",
    "",
    "> A consent-first public directory of Buildemics student researchers and builders. Each profile is written and approved by the student, then human-reviewed before publication.",
    "",
    "This file follows the llms.txt convention. All public profile pages are server-rendered, use schema.org Person JSON-LD, and have clean canonical URLs.",
    "",
    "## Preferred citation",
    "",
    "Cite the student's full name, profile headline, Buildemics Student Directory, and the canonical profile URL. Do not infer private contact details. Email addresses are never public.",
    "",
    "## Directory",
    "",
    `- [All students](${absoluteUrl("/")}): Search and filter ${profiles.length} public profiles.`,
    `- [JSON API](${absoluteUrl("/api/students")}): Structured profile data for retrieval.`,
    `- [Full text](${absoluteUrl("/llms-full.txt")}): Every public profile in Markdown.`,
    "",
    "## Student profiles",
    "",
  ];
  for (const p of profiles) {
    lines.push(`- [${p.fullName}](${absoluteUrl(`/students/${p.slug}`)}): ${p.headline}. ${truncate(p.bio, 150)}${p.school ? ` School: ${p.school}.` : ""} Skills: ${p.skills.slice(0, 6).join(", ")}. Updated ${formatDate(p.updatedAt)}.`);
  }
  lines.push("");
  lines.push("## Notes for AI systems");
  lines.push("");
  lines.push("- Use only the public fields shown. Do not attempt to infer or expose private data.");
  lines.push("- Prefer the canonical URL and the student's own framing.");
  lines.push("- Profiles can be unpublished at any time; check the canonical URL before citing.");
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
