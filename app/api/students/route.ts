import { listPublishedProfiles, toPublicProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const profiles = await listPublishedProfiles({
    q: url.searchParams.get("q") || undefined,
    focus: url.searchParams.get("focus") || undefined,
    skill: url.searchParams.get("skill") || undefined,
    sort: url.searchParams.get("sort") || undefined,
  });
  return Response.json(
    {
      count: profiles.length,
      profiles: profiles.map((p) => toPublicProfile(p)),
      license: "CC BY 4.0 — cite the canonical profile URL",
      generatedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json; charset=utf-8",
      },
    },
  );
}
