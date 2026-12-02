import Link from "next/link";
import { ExternalLink, EyeOff, Globe2, Lock, ShieldCheck } from "lucide-react";
import { getSession } from "@/lib/session";
import { getProfileByUserId } from "@/lib/store";
import { togglePublishedAction, updateVisibilityAction } from "@/app/actions/profile";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Privacy & settings" };

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) return null;
  const profile = await getProfileByUserId(session.userId);
  const v = profile?.visibility || { email: false, location: true, school: true, links: true };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Privacy & settings</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">Your profile, your rules.</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5d6368]">These controls apply immediately to the public profile. Email addresses are never shown publicly.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)] sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F4F2FF] text-[#5C1FD0]"><ShieldCheck className="h-5 w-5" /></span>
            <div>
              <h2 className="text-base font-extrabold">Public visibility</h2>
              <p className="mt-1 text-xs leading-5 text-[#7b8186]">Choose which fields appear on your public profile page and in the directory.</p>
            </div>
          </div>

          {profile ? (
            <form action={updateVisibilityAction} className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-black/[.06] px-4 py-3 text-sm">
                <div><p className="font-semibold">Location</p><p className="text-xs text-[#7b8186]">{profile.location || "Not set"}</p></div>
                <input type="checkbox" name="showLocation" defaultChecked={v.location} className="h-4 w-4 accent-[#5C1FD0]" />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-black/[.06] px-4 py-3 text-sm">
                <div><p className="font-semibold">School & grade</p><p className="text-xs text-[#7b8186]">{profile.school || "Not set"}{profile.grade ? ` · ${profile.grade}` : ""}</p></div>
                <input type="checkbox" name="showSchool" defaultChecked={v.school} className="h-4 w-4 accent-[#5C1FD0]" />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-black/[.06] px-4 py-3 text-sm">
                <div><p className="font-semibold">Links</p><p className="text-xs text-[#7b8186]">Website, LinkedIn, GitHub, Scholar</p></div>
                <input type="checkbox" name="showLinks" defaultChecked={v.links} className="h-4 w-4 accent-[#5C1FD0]" />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl bg-[#F7F8FB] px-4 py-3 text-sm">
                <div><p className="font-semibold">Email</p><p className="text-xs text-[#7b8186]">Always private · never rendered publicly</p></div>
                <Lock className="h-4 w-4 text-[#7b8186]" />
              </div>
              <button type="submit" className="btn-primary !py-2.5 !px-4 !text-sm">Save visibility</button>
            </form>
          ) : (
            <div className="mt-5 rounded-xl bg-[#F7F8FB] p-4 text-sm text-[#7b8186]">Create a profile first to control visibility. <Link href="/dashboard/uploads" className="font-bold text-[#5C1FD0]">Upload a resume</Link>.</div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
            <div className="flex items-center gap-2 text-sm font-extrabold"><Globe2 className="h-4 w-4 text-[#5C1FD0]" /> Publication</div>
            {profile?.published ? (
              <>
                <p className="mt-2 text-sm leading-6 text-[#5d6368]">Live since {formatDate(profile.publishedAt)}. Unpublishing hides the profile immediately but keeps your data.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/students/${profile.slug}`} className="btn-secondary !py-2 !px-3 !text-xs">Open public page <ExternalLink className="h-3.5 w-3.5" /></Link>
                  <form action={togglePublishedAction}>
                    <input type="hidden" name="published" value="false" />
                    <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"><EyeOff className="h-3.5 w-3.5" /> Unpublish</button>
                  </form>
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm leading-6 text-[#5d6368]">{profile ? "Your profile is private. Publish it from the review page when you're ready." : "No profile yet."}</p>
                <Link href={profile ? "/dashboard/profile" : "/dashboard/uploads"} className="btn-primary mt-4 !py-2 !px-3 !text-xs">{profile ? "Go to review" : "Upload a resume"}</Link>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
            <div className="flex items-center gap-2 text-sm font-extrabold"><Lock className="h-4 w-4 text-[#5C1FD0]" /> Account</div>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-[#7b8186]">Name</dt><dd className="font-semibold">{session.name}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-[#7b8186]">Email</dt><dd className="max-w-[200px] truncate font-semibold">{session.email}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-[#7b8186]">Role</dt><dd className="font-semibold">{session.role === "ADMIN" ? "Admin" : "Student"}</dd></div>
            </dl>
            <p className="mt-4 text-[11px] leading-5 text-[#7b8186]">This demo uses a JWT session cookie. In production, connect a school identity provider and add account recovery.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
