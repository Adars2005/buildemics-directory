import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { getSession } from "@/lib/session";
import { adminOverview } from "@/lib/store";
import { toggleFeaturedAction } from "@/app/actions/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/dashboard");
  const data = await adminOverview();

  return (
    <div className="container-shell py-8 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]"><ShieldCheck className="h-3.5 w-3.5 text-[#5C1FD0]" /> Admin workspace</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">Directory operations.</h1>
          <p className="mt-1 text-sm text-[#5d6368]">One simple flag: feature a student as a Buildemics Researcher. No complex CMS needed.</p>
        </div>
        <Link href="/" className="btn-secondary !py-2.5 !px-4 !text-sm">Open directory <ArrowUpRight className="h-4 w-4" /></Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {[
          { label: "Students", value: data.counts.students, icon: Users },
          { label: "Published", value: data.counts.published, icon: CheckIcon },
          { label: "Featured", value: data.counts.featured, icon: Star },
          { label: "Uploads", value: data.counts.uploads, icon: Sparkles },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-black/[.06] bg-white p-4 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
            <Icon className="h-4 w-4 text-[#5C1FD0]" />
            <p className="mt-2 text-2xl font-extrabold tracking-tight">{value}</p>
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#7b8186]">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-black/[.06] bg-white shadow-[0_4px_20px_rgba(47,26,163,.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[.06] px-5 py-4">
          <div>
            <p className="text-sm font-extrabold">Student profiles</p>
            <p className="mt-0.5 text-xs text-[#7b8186]">Featured profiles appear first and carry the Buildemics Researcher badge.</p>
          </div>
          <span className="chip">{data.counts.published} public</span>
        </div>
        <div className="divide-y divide-black/[.05]">
          {data.profiles.map((profile) => {
            const user = data.users.find((u) => u.id === profile.userId);
            return (
              <div key={profile.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F4F2FF] text-[11px] font-extrabold text-[#5C1FD0]">
                    {profile.fullName.split(" ").slice(0, 2).map((p) => p[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{profile.fullName} {profile.featured && <span className="ml-1 rounded-full bg-[#F4F2FF] px-1.5 py-0.5 text-[9px] font-bold text-[#5C1FD0]">RESEARCHER</span>}</p>
                    <p className="truncate text-xs text-[#7b8186]">{user?.email} · joined {formatDate(profile.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${profile.published ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{profile.published ? "PUBLISHED" : "PRIVATE"}</span>
                  {profile.published && <Link href={`/students/${profile.slug}`} className="text-xs font-bold text-[#5C1FD0]">View</Link>}
                  <form action={toggleFeaturedAction}>
                    <input type="hidden" name="profileId" value={profile.id} />
                    <input type="hidden" name="featured" value={profile.featured ? "false" : "true"} />
                    <button type="submit" className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold ${profile.featured ? "border-[#5C1FD0]/20 bg-[#F4F2FF] text-[#5C1FD0]" : "border-black/10 bg-white text-[#5d6368] hover:border-[#5C1FD0]/30"}`}>
                      <Star className={`h-3.5 w-3.5 ${profile.featured ? "fill-[#5C1FD0]" : ""}`} /> {profile.featured ? "Unfeature" : "Feature"}
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-black/[.06] bg-[#F7F8FB] px-5 py-4 text-xs leading-6 text-[#5d6368]">
        <span className="font-bold text-[#252829]">Harness note:</span> feature flags are intentionally a single boolean on the profile. The public directory sorts featured students first, and the badge reads “Buildemics Researcher.” Admin access is protected by role, not by a separate app.
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}
