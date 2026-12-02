import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, UploadCloud } from "lucide-react";
import { getSession } from "@/lib/session";
import { getLatestDraft, getProfileByUserId } from "@/lib/store";
import { profileDraftSchema } from "@/lib/validators";
import { ProfileForm } from "@/components/profile-form";

export const metadata = { title: "My public profile" };

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) return null;
  const [profile, draft] = await Promise.all([getProfileByUserId(session.userId), getLatestDraft(session.userId)]);

  const parsedDraft = draft ? profileDraftSchema.safeParse(draft.data) : null;
  const initial = parsedDraft?.success
    ? parsedDraft.data
    : profile
      ? {
          fullName: profile.fullName,
          headline: profile.headline,
          location: profile.location,
          school: profile.school,
          grade: profile.grade,
          bio: profile.bio,
          researchSummary: profile.researchSummary,
          links: profile.links,
          skills: profile.skills,
          projects: profile.projects,
          research: profile.research,
          activities: profile.activities.map((a) => ({ title: a.title, description: a.description || "" })),
          confidence: "high" as const,
        }
      : null;

  if (!initial) {
    return (
      <div className="rounded-2xl border border-black/[.06] bg-white p-8 text-center shadow-[0_4px_20px_rgba(47,26,163,.03)]">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#F4F2FF] text-[#5C1FD0]"><UploadCloud className="h-5 w-5" /></span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Start with an upload.</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#5d6368]">Upload a resume or paste your text. We&apos;ll create a private draft that you can edit and publish.</p>
        <Link href="/dashboard/uploads" className="btn-primary mt-5 !py-2.5 !px-4 !text-sm">Upload a resume</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Review & publish</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">Make it sound like you.</h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5d6368]">
            The AI draft is a starting point, not a verdict. Edit claims, remove anything you don&apos;t want public, and choose your privacy settings.
          </p>
        </div>
        {profile?.published && (
          <Link href={`/students/${profile.slug}`} className="btn-secondary !py-2.5 !px-4 !text-sm">View live profile <ArrowUpRight className="h-4 w-4" /></Link>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-[#7b8186]">
        <span className="inline-flex items-center gap-1 rounded-full border border-black/[.06] bg-white px-2.5 py-1 font-semibold"><ClipboardCheck className="h-3.5 w-3.5 text-[#5C1FD0]" /> Human review required</span>
        <span className="rounded-full border border-black/[.06] bg-white px-2.5 py-1 font-semibold">{profile?.published ? "Published profile" : "Private draft"}</span>
        {draft && <span className="rounded-full border border-[#5C1FD0]/15 bg-[#F4F2FF] px-2.5 py-1 font-semibold text-[#4b3b72]">AI draft · {draft.model}</span>}
      </div>

      <ProfileForm
        initial={initial}
        visibility={profile?.visibility || { email: false, location: true, school: true, links: true }}
        published={Boolean(profile?.published)}
        aiModel={draft?.model || profile?.aiModel}
      />
    </div>
  );
}
