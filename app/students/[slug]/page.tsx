import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, ExternalLink, GraduationCap, Link2, MapPin, Share2, Sparkles } from "lucide-react";
import { getPublishedProfileBySlug, listPublishedProfiles, toPublicProfile } from "@/lib/store";
import { absoluteUrl, formatDate, initials, isSafeExternalUrl } from "@/lib/utils";
import { ProfileTabs } from "@/components/profile-tabs";
import { CopyCitation, ShareButton } from "@/components/share-button";
import { StudentCard } from "@/components/student-card";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ published?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getPublishedProfileBySlug(slug);
  if (!profile) return { title: "Profile not found" };
  const publicProfile = toPublicProfile(profile);
  const title = `${profile.fullName} — ${profile.headline}`;
  const description = profile.bio.slice(0, 160);
  const og = `/api/og?name=${encodeURIComponent(profile.fullName)}&headline=${encodeURIComponent(profile.headline)}&featured=${profile.featured ? "1" : "0"}&hue=${profile.avatarHue}`;
  return {
    title,
    description,
    alternates: { canonical: `/students/${slug}` },
    openGraph: { title, description, type: "profile", url: `/students/${slug}`, images: [{ url: og, width: 1200, height: 630, alt: `${profile.fullName} — ${profile.headline}` }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
    other: { "profile:slug": slug, ...(publicProfile.school ? { "profile:school": publicProfile.school } : {}) },
  };
}

export default async function StudentProfilePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { published } = await searchParams;
  const record = await getPublishedProfileBySlug(slug);
  if (!record) notFound();
  const profile = toPublicProfile(record);
  const all = await listPublishedProfiles();
  const related = all.filter((p) => p.slug !== profile.slug && p.skills.some((s) => profile.skills.includes(s))).slice(0, 3);
  const links = Object.entries(profile.links).filter(([, value]) => isSafeExternalUrl(value));
  const citation = `${profile.fullName}. “${profile.headline}.” Buildemics Student Directory, ${formatDate(profile.updatedAt || profile.publishedAt)}. ${absoluteUrl(`/students/${profile.slug}`)}.`;
  const gradient = `linear-gradient(135deg, hsl(${profile.avatarHue} 70% 93%), hsl(${profile.avatarHue + 30} 70% 76%))`;

  const personLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    description: profile.bio,
    url: absoluteUrl(`/students/${profile.slug}`),
    image: absoluteUrl(`/api/og?name=${encodeURIComponent(profile.fullName)}&headline=${encodeURIComponent(profile.headline)}&featured=${profile.featured ? "1" : "0"}&hue=${profile.avatarHue}`),
    jobTitle: profile.headline,
    knowsAbout: profile.skills,
    sameAs: links.map(([, value]) => value),
  };
  if (profile.school) personLd.alumniOf = { "@type": "EducationalOrganization", name: profile.school };
  if (profile.location) personLd.homeLocation = { "@type": "Place", name: profile.location };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Directory", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Students", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 3, name: profile.fullName, item: absoluteUrl(`/students/${profile.slug}`) },
    ],
  };

  return (
    <div className="bg-[#fbfbfd]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personLd, breadcrumbLd]) }} />

      <div className="container-shell pt-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5d6368] hover:text-[#2F1AA3]">
          <ArrowLeft className="h-4 w-4" /> Back to directory
        </Link>
      </div>

      {published === "1" && (
        <div className="container-shell mt-4">
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> Your profile is live. Share the clean URL below with anyone.
          </div>
        </div>
      )}

      <section className="container-shell pt-8">
        <div className="overflow-hidden rounded-3xl border border-black/[.06] bg-white shadow-[0_10px_40px_rgba(47,26,163,.06)]">
          <div className="gradient-hero px-6 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl text-2xl font-extrabold text-[#2F1AA3] shadow-sm ring-1 ring-black/5 sm:h-28 sm:w-28" style={{ background: gradient }}>
                  {initials(profile.fullName)}
                </div>
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    {profile.featured && <span className="badge-researcher"><Sparkles className="h-3 w-3" /> Buildemics Researcher</span>}
                    <span className="rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-[#7b8186]">Student profile</span>
                  </div>
                  <h1 className="mt-3 text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">{profile.fullName}</h1>
                  <p className="mt-2 text-base font-medium leading-7 text-[#4b5054] sm:text-lg">{profile.headline}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5d6368]">
                    {profile.school && <span className="inline-flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5 text-[#5C1FD0]" /> {profile.school}{profile.grade ? ` · ${profile.grade}` : ""}</span>}
                    {profile.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-[#5C1FD0]" /> {profile.location}</span>}
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-[#5C1FD0]" /> Updated {formatDate(profile.updatedAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <ShareButton title={`${profile.fullName} — Buildemics`} text={`Check out ${profile.fullName}'s profile on the Buildemics Student Directory.`} />
                {links[0] && <a href={links[0][1]} target="_blank" rel="noreferrer noopener" className="btn-primary !py-2.5 !px-4 !text-sm">Visit link <ExternalLink className="h-4 w-4" /></a>}
              </div>
            </div>
          </div>

          <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1fr_300px]">
            <div className="min-w-0">
              <ProfileTabs
                counts={{ research: profile.research.length, projects: profile.projects.length, skills: profile.skills.length }}
                about={
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-extrabold tracking-tight">About</h2>
                      <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-[#3b3f42]">{profile.bio}</p>
                    </div>
                    {profile.activities.length > 0 && (
                      <div>
                        <h2 className="text-lg font-extrabold tracking-tight">Beyond the classroom</h2>
                        <div className="mt-3 space-y-2.5">
                          {profile.activities.map((activity) => (
                            <div key={activity.title} className="rounded-xl border border-black/[.06] bg-[#fcfcfd] px-4 py-3">
                              <p className="text-sm font-bold">{activity.title}</p>
                              {activity.description && <p className="mt-0.5 text-sm leading-6 text-[#5d6368]">{activity.description}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                }
                research={
                  <div className="space-y-5">
                    {profile.researchSummary && (
                      <div>
                        <h2 className="text-lg font-extrabold tracking-tight">Research focus</h2>
                        <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-[#3b3f42]">{profile.researchSummary}</p>
                      </div>
                    )}
                    {profile.research.length === 0 ? (
                      <p className="rounded-xl bg-[#F7F8FB] px-4 py-5 text-sm text-[#7b8186]">No research items have been added yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {profile.research.map((item) => (
                          <article key={item.title} className="rounded-xl border border-black/[.06] bg-white p-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="text-sm font-bold">{item.title}</h3>
                              {item.year && <span className="chip">{item.year}</span>}
                            </div>
                            <p className="mt-1.5 text-sm leading-6 text-[#5d6368]">{item.summary}</p>
                            {item.link && isSafeExternalUrl(item.link) && <a href={item.link} target="_blank" rel="noreferrer noopener" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#5C1FD0]">Read more <ArrowUpRight className="h-3 w-3" /></a>}
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                }
                projects={
                  <div className="space-y-3">
                    {profile.projects.length === 0 ? (
                      <p className="rounded-xl bg-[#F7F8FB] px-4 py-5 text-sm text-[#7b8186]">No projects have been added yet.</p>
                    ) : (
                      profile.projects.map((project, i) => (
                        <article key={project.title} className="rounded-xl border border-black/[.06] bg-white p-4">
                          <div className="flex items-start gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F4F2FF] text-xs font-extrabold text-[#5C1FD0]">{String(i + 1).padStart(2, "0")}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <h3 className="text-sm font-bold">{project.title}</h3>
                                {project.link && isSafeExternalUrl(project.link) && <a href={project.link} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-xs font-bold text-[#5C1FD0]">Open <ArrowUpRight className="h-3 w-3" /></a>}
                              </div>
                              <p className="mt-1.5 text-sm leading-6 text-[#5d6368]">{project.description}</p>
                              {project.tags.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>}
                            </div>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                }
                skills={
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight">Skills & tools</h2>
                    <p className="mt-1 text-sm text-[#5d6368]">Specific capabilities this student has chosen to share.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {profile.skills.map((skill) => <span key={skill} className="rounded-full border border-[#5C1FD0]/12 bg-[#F4F2FF] px-3 py-1.5 text-sm font-semibold text-[#4b3b72]">{skill}</span>)}
                    </div>
                  </div>
                }
              />
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-black/[.06] bg-[#fcfcfd] p-4">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">At a glance</p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {profile.school && <div><dt className="text-[11px] text-[#7b8186]">School</dt><dd className="font-semibold">{profile.school}</dd></div>}
                  {profile.grade && <div><dt className="text-[11px] text-[#7b8186]">Year</dt><dd className="font-semibold">{profile.grade}</dd></div>}
                  {profile.location && <div><dt className="text-[11px] text-[#7b8186]">Location</dt><dd className="font-semibold">{profile.location}</dd></div>}
                  <div><dt className="text-[11px] text-[#7b8186]">On Buildemics</dt><dd className="font-semibold">Since {formatDate(profile.publishedAt)}</dd></div>
                </dl>
              </div>

              {links.length > 0 && (
                <div className="rounded-2xl border border-black/[.06] bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">Links</p>
                  <div className="mt-3 space-y-2">
                    {links.map(([key, value]) => (
                      <a key={key} href={value} target="_blank" rel="noreferrer noopener" className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-[#4b5054] hover:bg-[#F4F2FF] hover:text-[#2F1AA3]">
                        <span className="inline-flex items-center gap-1.5 capitalize"><Link2 className="h-3.5 w-3.5 text-[#5C1FD0]" /> {key}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-[#5C1FD0]/12 bg-[#F4F2FF] p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.14em] text-[#5C1FD0]"><Share2 className="h-3.5 w-3.5" /> Cite this profile</p>
                <p className="mt-2 text-xs leading-5 text-[#4b3b72]">{citation}</p>
                <div className="mt-3"><CopyCitation citation={citation} /></div>
              </div>

              <div className="rounded-2xl border border-black/[.06] bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">For humans & machines</p>
                <p className="mt-2 text-xs leading-5 text-[#5d6368]">This profile is server-rendered with schema.org Person markup and a Markdown mirror for LLM crawlers.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={`/students/${profile.slug}/markdown`} className="chip">Markdown</a>
                  <a href={`/api/students/${profile.slug}`} className="chip">JSON</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-shell pt-12">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Related students</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-[-.03em]">More work like this.</h2>
            </div>
            <Link href="/" className="text-xs font-bold text-[#5C1FD0]">View all</Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {related.map((p) => <StudentCard key={p.slug} profile={toPublicProfile(p)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
