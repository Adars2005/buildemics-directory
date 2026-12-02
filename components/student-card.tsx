import Link from "next/link";
import { ArrowUpRight, FlaskConical, FolderGit2 } from "lucide-react";
import type { PublicProfile } from "@/lib/types";
import { initials } from "@/lib/utils";

export function StudentCard({ profile }: { profile: PublicProfile }) {
  const gradient = `linear-gradient(135deg, hsl(${profile.avatarHue} 70% 92%), hsl(${profile.avatarHue + 32} 72% 78%))`;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-black/[.07] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#5C1FD0]/25 hover:shadow-[0_16px_40px_rgba(47,26,163,.10)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-sm font-extrabold text-[#2F1AA3]" style={{ background: gradient }}>
            {initials(profile.fullName)}
          </div>
          <div>
            <h3 className="text-[15px] font-bold leading-tight tracking-tight">{profile.fullName}</h3>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#5d6368]">{profile.headline}</p>
          </div>
        </div>
        {profile.featured && <span className="badge-researcher shrink-0">Buildemics Researcher</span>}
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#4b5054]">{profile.bio}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {profile.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="chip">{skill}</span>
        ))}
        {profile.skills.length > 4 && <span className="chip">+{profile.skills.length - 4}</span>}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div className="flex items-center gap-3 text-xs text-[#7b8186]">
          {profile.research.length > 0 && <span className="inline-flex items-center gap-1"><FlaskConical className="h-3.5 w-3.5" /> {profile.research.length} research</span>}
          {profile.projects.length > 0 && <span className="inline-flex items-center gap-1"><FolderGit2 className="h-3.5 w-3.5" /> {profile.projects.length} projects</span>}
        </div>
        <Link href={`/students/${profile.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-[#5C1FD0] group-hover:text-[#2F1AA3]">
          View profile <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
