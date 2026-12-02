"use client";

import { useState } from "react";
import { BookOpen, FolderGit2, Sparkles, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "about", label: "About", icon: Sparkles },
  { id: "research", label: "Research", icon: BookOpen },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Wrench },
] as const;

export function ProfileTabs({
  about,
  research,
  projects,
  skills,
  counts,
}: {
  about: React.ReactNode;
  research: React.ReactNode;
  projects: React.ReactNode;
  skills: React.ReactNode;
  counts: { research: number; projects: number; skills: number };
}) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("about");
  const content: Record<string, React.ReactNode> = { about, research, projects, skills };

  return (
    <div>
      <div className="flex gap-1 overflow-x-auto border-b border-black/[.07] pb-px" role="tablist" aria-label="Profile sections">
        {tabs.map(({ id, label, icon: Icon }) => {
          const count = id === "research" ? counts.research : id === "projects" ? counts.projects : id === "skills" ? counts.skills : 0;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active === id}
              onClick={() => setActive(id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3.5 py-3 text-sm font-semibold transition",
                active === id ? "border-[#5C1FD0] text-[#2F1AA3]" : "border-transparent text-[#7b8186] hover:text-[#252829]",
              )}
            >
              <Icon className="h-4 w-4" /> {label}
              {count > 0 && <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-bold", active === id ? "bg-[#F4F2FF] text-[#5C1FD0]" : "bg-black/[.04] text-[#7b8186]")}>{count}</span>}
            </button>
          );
        })}
      </div>
      <div className="pt-6">
        {tabs.map(({ id }) => (
          <div key={id} role="tabpanel" hidden={active !== id}>{content[id]}</div>
        ))}
      </div>
    </div>
  );
}
