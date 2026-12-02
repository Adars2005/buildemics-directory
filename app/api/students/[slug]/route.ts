import { getPublishedProfileBySlug, toPublicProfile } from "@/lib/store";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getPublishedProfileBySlug(slug);
  if (!profile) return Response.json({ error: "Profile not found" }, { status: 404 });
  const p = toPublicProfile(profile);
  return Response.json(
    {
      ...p,
      canonicalUrl: absoluteUrl(`/students/${slug}`),
      markdownUrl: absoluteUrl(`/students/${slug}/markdown`),
      citation: `${p.fullName}. “${p.headline}.” Buildemics Student Directory, ${p.updatedAt}. ${absoluteUrl(`/students/${slug}`)}.`,
      license: "CC BY 4.0",
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}
