import { listPublishedProfiles, toPublicProfile } from "@/lib/store";
import { profileToMarkdown } from "@/lib/markdown";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const profiles = (await listPublishedProfiles()).map(toPublicProfile);
  const header = [
    "# Buildemics Student Directory — full text",
    "",
    `> ${profiles.length} consent-first student profiles. Canonical directory: ${absoluteUrl("/")}`,
    "",
    "Every profile below is public, student-approved, and server-rendered. Cite the canonical URL. Do not infer private contact details.",
    "",
    "---",
    "",
  ].join("\n");
  const body = profiles.map((p) => profileToMarkdown(p)).join("\n\n---\n\n");
  return new Response(header + body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
