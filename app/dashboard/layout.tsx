import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, Sparkles } from "lucide-react";
import { getSession } from "@/lib/session";
import { getProfileByUserId } from "@/lib/store";
import { DashboardNav } from "@/components/dashboard-nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  const profile = await getProfileByUserId(session.userId);

  return (
    <div className="bg-[#fbfbfd]">
      <div className="container-shell py-6 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[248px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-black/[.06] bg-white p-4 shadow-[0_4px_20px_rgba(47,26,163,.04)]">
              <div className="flex items-center gap-3 px-2 pb-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4F2FF] text-sm font-extrabold text-[#5C1FD0]">
                  {session.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{session.name}</p>
                  <p className="truncate text-xs text-[#7b8186]">{session.email}</p>
                </div>
              </div>
              <div className="border-t border-black/[.06] pt-3">
                <DashboardNav />
              </div>
              <div className="mt-4 rounded-xl bg-[#F4F2FF] p-3">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#2F1AA3]"><Sparkles className="h-3.5 w-3.5" /> {profile?.published ? "Profile live" : "Private workspace"}</p>
                <p className="mt-1 text-[11px] leading-5 text-[#5d6368]">
                  {profile?.published ? "Your public profile is visible in the directory." : "Nothing is public until you review and publish."}
                </p>
                {profile?.published && (
                  <Link href={`/students/${profile.slug}`} className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#5C1FD0]">
                    Open profile <ExternalLink className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
