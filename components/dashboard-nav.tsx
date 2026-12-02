"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, Settings, Shield, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "My public profile", icon: UserRound },
  { href: "/dashboard/uploads", label: "Uploads & AI draft", icon: FileText },
  { href: "/dashboard/settings", label: "Privacy & settings", icon: Settings },
];

export function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:pb-0" aria-label="Dashboard">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              active ? "bg-[#F4F2FF] text-[#2F1AA3]" : "text-[#5d6368] hover:bg-black/[.03] hover:text-[#252829]",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
      <Link href="/" className="inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#5d6368] hover:bg-black/[.03] hover:text-[#252829]">
        <Shield className="h-4 w-4" /> View public directory
      </Link>
    </nav>
  );
}
