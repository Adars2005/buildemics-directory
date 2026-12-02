import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpenText, FlaskConical, FolderGit2, Search, Sparkles, Users } from "lucide-react";
import { directoryStats, listAllSkills, listPublishedProfiles } from "@/lib/store";
import { StudentCard } from "@/components/student-card";

export const metadata: Metadata = {
  title: "Student Public Directory",
  description:
    "Explore consent-first profiles from Buildemics student researchers and builders. Search by name, skill, research topic, or project.",
  alternates: { canonical: "/" },
  openGraph: { title: "Buildemics Student Public Directory", description: "Discover student researchers and builders — with consent-first, human-reviewed profiles.", url: "/" },
};

type SearchParams = Promise<{ q?: string; focus?: string; skill?: string; sort?: string }>;

function buildHref(current: Record<string, string | undefined>, updates: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  const merged = { ...current, ...updates };
  Object.entries(merged).forEach(([k, v]) => {
    if (v && v !== "all") sp.set(k, v);
  });
  const qs = sp.toString();
  return qs ? `/?${qs}` : "/";
}

export default async function DirectoryPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const [profiles, stats, skills] = await Promise.all([
    listPublishedProfiles({ q: params.q, focus: params.focus, skill: params.skill, sort: params.sort }),
    directoryStats(),
    listAllSkills(),
  ]);
  const featured = profiles.filter((p) => p.featured);
  const rest = profiles.filter((p) => !p.featured);
  const hasFilters = Boolean(params.q || (params.focus && params.focus !== "all") || (params.skill && params.skill !== "all"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Buildemics Student Public Directory",
        url: process.env.NEXT_PUBLIC_APP_URL || undefined,
        potentialAction: {
          "@type": "SearchAction",
          target: `${process.env.NEXT_PUBLIC_APP_URL || ""}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "Buildemics student profiles",
        itemListElement: profiles.slice(0, 20).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${process.env.NEXT_PUBLIC_APP_URL || ""}/students/${p.slug}`,
          name: p.fullName,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="gradient-hero border-b border-black/[.04]">
        <div className="container-shell pb-12 pt-14 md:pb-16 md:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5C1FD0]/15 bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#5C1FD0]">
              <Sparkles className="h-3.5 w-3.5" /> Public directory · consent-first
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-.04em] text-[#252829] sm:text-5xl md:text-6xl">
              Find the student <span className="text-[#5C1FD0]">behind the work.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5d6368] sm:text-lg">
              Research, projects, and skills from Buildemics students — written and published by them. Search for a topic, a skill, or a person.
            </p>

            <form action="/" method="get" className="mx-auto mt-8 max-w-2xl">
              <div className="flex flex-col gap-2 rounded-2xl border border-[#5C1FD0]/12 bg-white p-2 shadow-[0_18px_50px_rgba(47,26,163,.10)] sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa0a4]" />
                  <input
                    name="q"
                    defaultValue={params.q || ""}
                    placeholder="Try “climate”, “protein folding”, or “Python”"
                    className="h-11 w-full rounded-xl border-0 bg-transparent pl-10 pr-3 text-sm outline-none placeholder:text-[#9aa0a4]"
                    aria-label="Search students"
                  />
                </div>
                {params.focus && <input type="hidden" name="focus" value={params.focus} />}
                {params.skill && <input type="hidden" name="skill" value={params.skill} />}
                <button type="submit" className="btn-primary h-11 !rounded-xl">Search directory</button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
              <Link href={buildHref(params, { focus: "all" })} className={`rounded-full px-3 py-1.5 font-semibold ${!params.focus || params.focus === "all" ? "bg-[#5C1FD0] text-white" : "border border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>All students</Link>
              <Link href={buildHref(params, { focus: "research" })} className={`rounded-full px-3 py-1.5 font-semibold ${params.focus === "research" ? "bg-[#5C1FD0] text-white" : "border border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>Researchers</Link>
              <Link href={buildHref(params, { focus: "projects" })} className={`rounded-full px-3 py-1.5 font-semibold ${params.focus === "projects" ? "bg-[#5C1FD0] text-white" : "border border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>Project builders</Link>
              <span className="mx-1 h-4 w-px bg-black/10" />
              <Link href={buildHref(params, { sort: "featured" })} className={`rounded-full px-3 py-1.5 font-semibold ${!params.sort || params.sort === "featured" ? "bg-[#252829] text-white" : "border border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>Featured</Link>
              <Link href={buildHref(params, { sort: "new" })} className={`rounded-full px-3 py-1.5 font-semibold ${params.sort === "new" ? "bg-[#252829] text-white" : "border border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>Newest</Link>
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Users, value: stats.students, label: "students" },
              { icon: FlaskConical, value: stats.researchers, label: "researchers" },
              { icon: FolderGit2, value: stats.projects, label: "projects" },
              { icon: BookOpenText, value: stats.schools, label: "schools" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-2xl border border-black/[.06] bg-white/75 px-3 py-3 text-center backdrop-blur">
                <Icon className="mx-auto h-4 w-4 text-[#5C1FD0]" />
                <p className="mt-1 text-xl font-extrabold tracking-tight">{value}</p>
                <p className="text-[10px] font-semibold uppercase tracking-[.1em] text-[#7b8186]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">{hasFilters ? "Search results" : "Featured researchers"}</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">{hasFilters ? `${profiles.length} ${profiles.length === 1 ? "profile" : "profiles"} found` : "Students worth knowing."}</h2>
            <p className="mt-1 text-sm text-[#5d6368]">{hasFilters ? "Refine your search or explore all students." : "A small, curated view of the Buildemics community. Every profile is student-approved."}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {params.skill && <Link href={buildHref(params, { skill: undefined })} className="chip">Skill: {params.skill} <span className="ml-1 font-bold">×</span></Link>}
            {hasFilters && <Link href="/" className="text-xs font-bold text-[#5C1FD0]">Clear filters</Link>}
            <Link href="/signup" className="btn-secondary !py-2 !px-3 !text-xs">Join the directory <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>

        {profiles.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-black/[.06] bg-white p-10 text-center">
            <Search className="mx-auto h-6 w-6 text-[#9aa0a4]" />
            <h3 className="mt-3 text-lg font-extrabold">No profiles match that search.</h3>
            <p className="mt-1 text-sm text-[#5d6368]">Try a broader term like “research”, “climate”, or “design”.</p>
            <Link href="/" className="btn-secondary mt-5 !py-2.5 !px-4 !text-sm">Clear search</Link>
          </div>
        ) : (
          <>
            {!hasFilters && featured.length > 0 && (
              <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {featured.map((profile) => <StudentCard key={profile.slug} profile={profile} />)}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">{hasFilters ? "All matches" : "More students"}</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight">{hasFilters ? "Explore the results" : "Keep exploring."}</h2>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {skills.slice(0, 8).map((s) => (
                  <Link key={s.name} href={buildHref(params, { skill: s.name })} className={`rounded-full border px-2.5 py-1 font-semibold ${params.skill === s.name ? "border-[#5C1FD0] bg-[#5C1FD0] text-white" : "border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>{s.name}</Link>
                ))}
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {(hasFilters ? profiles : rest).map((profile) => <StudentCard key={profile.slug} profile={profile} />)}
            </div>
          </>
        )}
      </section>

      <section className="container-shell pb-6">
        <div className="overflow-hidden rounded-3xl border border-[#5C1FD0]/12 bg-[#252829] p-7 text-white sm:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#BA8CEE]">Your work deserves a clean URL</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">Build a profile you&apos;d actually send to a mentor.</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">Upload a resume, review the AI draft, and publish only what you choose. No public email. No auto-publish. No pressure.</p>
            </div>
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#252829] hover:bg-[#F4F2FF]">Create your profile <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
