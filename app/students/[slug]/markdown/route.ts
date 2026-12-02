import { getPublishedProfileBySlug, toPublicProfile } from "@/lib/store";
import { profileToMarkdown } from "@/lib/markdown";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getPublishedProfileBySlug(slug);
  if (!profile) return new Response("Profile not found", { status: 404 });
  const markdown = profileToMarkdown(toPublicProfile(profile));
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
