import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Globe2, Sparkles, UploadCloud } from "lucide-react";
import { getSession } from "@/lib/session";
import { getLatestDraft, getProfileByUserId, listUploads } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;
  const [profile, draft, uploads] = await Promise.all([
    getProfileByUserId(session.userId),
    getLatestDraft(session.userId),
    listUploads(session.userId),
  ]);
  const firstName = session.name.split(" ")[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Student workspace</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">Hey, {firstName}.</h1>
          <p className="mt-1 text-sm text-[#5d6368]">Let&apos;s make your work easy to find — and keep you in control of what&apos;s public.</p>
        </div>
        {profile?.published ? (
          <Link href={`/students/${profile.slug}`} className="btn-secondary !py-2.5 !px-4 !text-sm"><Globe2 className="h-4 w-4" /> View live profile</Link>
        ) : (
          <Link href="/dashboard/uploads" className="btn-primary !py-2.5 !px-4 !text-sm"><UploadCloud className="h-4 w-4" /> Upload resume</Link>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-[#7b8186]">Profile status</p>
          <p className="mt-2 text-lg font-extrabold">{profile?.published ? "Live & public" : profile ? "Private draft" : "Not created"}</p>
          <p className="mt-1 text-xs text-[#7b8186]">{profile?.published ? `Published ${formatDate(profile.publishedAt)}` : "Consent required to publish"}</p>
        </div>
        <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-[#7b8186]">AI drafts</p>
          <p className="mt-2 text-lg font-extrabold">{draft ? "Ready to review" : "None yet"}</p>
          <p className="mt-1 text-xs text-[#7b8186]">{draft ? `Drafted ${formatDate(draft.createdAt)}` : "Upload a resume to start"}</p>
        </div>
        <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-[#7b8186]">Resume uploads</p>
          <p className="mt-2 text-lg font-extrabold">{uploads.length}</p>
          <p className="mt-1 text-xs text-[#7b8186]">Files are private, never listed</p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-[#5C1FD0]/12 bg-gradient-to-br from-[#F4F2FF] to-white p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#5C1FD0]"><Sparkles className="h-3.5 w-3.5" /> Next best step</div>
          {!profile && !draft && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Turn your resume into a structured profile.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#5d6368]">Upload a PDF or paste your resume text. AI drafts the structure; you edit every word and decide what becomes public.</p>
              <Link href="/dashboard/uploads" className="btn-primary mt-5 !py-2.5 !px-4 !text-sm">Start with an upload <ArrowRight className="h-4 w-4" /></Link>
            </>
          )}
          {draft && !profile?.published && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Your AI draft is ready for review.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#5d6368]">Check names, claims, and links. Then confirm consent and publish. Nothing is public until you do.</p>
              <Link href="/dashboard/profile" className="btn-primary mt-5 !py-2.5 !px-4 !text-sm">Review & publish <ArrowRight className="h-4 w-4" /></Link>
            </>
          )}
          {profile?.published && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Your profile is live.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#5d6368]">Share the clean URL, update your research, or change exactly which fields the public can see.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/students/${profile.slug}`} className="btn-primary !py-2.5 !px-4 !text-sm">Open public profile <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/dashboard/settings" className="btn-secondary !py-2.5 !px-4 !text-sm">Privacy settings</Link>
              </div>
            </>
          )}
          {profile && !draft && !profile.published && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Your profile is still private.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#5d6368]">Finish the review, confirm consent, and publish when you&apos;re ready.</p>
              <Link href="/dashboard/profile" className="btn-primary mt-5 !py-2.5 !px-4 !text-sm">Continue profile <ArrowRight className="h-4 w-4" /></Link>
            </>
          )}
        </div>

        <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
          <p className="text-sm font-extrabold">How it works</p>
          <ol className="mt-4 space-y-3 text-sm text-[#5d6368]">
            {[
              "Upload a resume or paste your story.",
              "AI drafts a structured profile — no auto-publish.",
              "You edit, set privacy, and confirm consent.",
              "Publish to a clean, shareable URL.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F4F2FF] text-[11px] font-extrabold text-[#5C1FD0]">{i + 1}</span>
                <span className="leading-6">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-extrabold">Recent uploads</p>
          <Link href="/dashboard/uploads" className="text-xs font-bold text-[#5C1FD0]">Manage uploads</Link>
        </div>
        {uploads.length === 0 ? (
          <div className="mt-4 rounded-xl bg-[#F7F8FB] px-4 py-6 text-center text-sm text-[#7b8186]">
            <FileText className="mx-auto h-5 w-5" />
            <p className="mt-2">No uploads yet. Your resume is only used to draft your profile.</p>
          </div>
        ) : (
          <div className="mt-3 divide-y divide-black/[.05]">
            {uploads.slice(0, 3).map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{u.filename}</p>
                  <p className="text-xs text-[#7b8186]">{formatDate(u.createdAt)} · {(u.size / 1024).toFixed(0)} KB</p>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${u.status === "READY" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {u.status === "READY" && <CheckCircle2 className="h-3 w-3" />} {u.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
