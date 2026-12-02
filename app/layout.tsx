import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { getSession } from "@/lib/session";
import { logoutAction } from "./actions/auth";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "Buildemics Student Directory — discover student researchers and builders",
    template: "%s · Buildemics Directory",
  },
  description:
    "A public, student-controlled directory of Buildemics researchers, builders, and curious minds. Explore projects, research, and skills — with consent-first profiles.",
  openGraph: {
    title: "Buildemics Student Directory",
    description: "Discover student researchers and builders. Consent-first, human-reviewed profiles.",
    type: "website",
    siteName: "Buildemics Directory",
  },
  twitter: { card: "summary_large_image", title: "Buildemics Student Directory" },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='%235C1FD0'/><path d='M18 22h28v7H25v7h16v7H25v9h-7V22z' fill='white'/></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#5C1FD0",
  width: "device-width",
  initialScale: 1,
};

function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-[#252829]">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#5C1FD0] text-white shadow-[0_6px_18px_rgba(92,31,208,.28)]">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M6 5h9a4 4 0 0 1 0 8H8v6H6V5Zm2 2v4h7a2 2 0 1 0 0-4H8Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-[17px]">buildemics<span className="text-[#5C1FD0]">.</span></span>
    </span>
  );
}

async function SiteHeader() {
  const session = await getSession();
  return (
    <header className="sticky top-0 z-40 border-b border-black/[.055] bg-white/80 backdrop-blur-xl">
      <div className="container-shell flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label="Buildemics Directory home">
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#4b5054] md:flex" aria-label="Main navigation">
          <Link href="/" className="hover:text-[#2F1AA3]">Directory</Link>
          <Link href="/about" className="hover:text-[#2F1AA3]">About</Link>
          <Link href="/for-students" className="hover:text-[#2F1AA3]">For Students</Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {session ? (
            <>
              <Link href={session.role === "ADMIN" ? "/admin" : "/dashboard"} className="btn-secondary !py-2 !px-4 !text-sm">
                {session.role === "ADMIN" ? "Admin" : "Dashboard"}
              </Link>
              <form action={logoutAction}>
                <button className="text-sm font-medium text-[#5d6368] hover:text-[#2F1AA3]" type="submit">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-[#3b3f42] hover:text-[#2F1AA3]">Log in</Link>
              <Link href="/signup" className="btn-primary !py-2.5 !px-4 !text-sm">Create profile</Link>
            </>
          )}
        </div>
        <details className="relative md:hidden">
          <summary className="list-none rounded-lg border border-black/10 px-3 py-2 text-sm font-semibold">Menu</summary>
          <div className="absolute right-0 mt-2 w-52 rounded-xl border border-black/10 bg-white p-2 shadow-xl">
            <Link href="/" className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F4F2FF]">Directory</Link>
            <Link href="/about" className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F4F2FF]">About</Link>
            <Link href="/for-students" className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F4F2FF]">For Students</Link>
            {session ? (
              <>
                <Link href={session.role === "ADMIN" ? "/admin" : "/dashboard"} className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F4F2FF]">
                  {session.role === "ADMIN" ? "Admin" : "Dashboard"}
                </Link>
                <form action={logoutAction}>
                  <button className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[#F4F2FF]" type="submit">Sign out</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F4F2FF]">Log in</Link>
                <Link href="/signup" className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#5C1FD0] hover:bg-[#F4F2FF]">Create profile</Link>
              </>
            )}
          </div>
        </details>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-black/[.055] bg-[#F7F8FB]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#5d6368]">
            A consent-first public directory for young researchers and builders. Every profile is written, reviewed, and published by the student.
          </p>
          <p className="mt-5 text-xs text-[#7b8186]">Buildemics Tech Intern Assignment · 2026</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#4b5054]">
            <Link href="/" className="hover:text-[#2F1AA3]">Student directory</Link>
            <Link href="/about" className="hover:text-[#2F1AA3]">About the project</Link>
            <Link href="/for-students" className="hover:text-[#2F1AA3]">For students</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">For machines</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#4b5054]">
            <a href="/llms.txt" className="hover:text-[#2F1AA3]">llms.txt</a>
            <a href="/llms-full.txt" className="hover:text-[#2F1AA3]">llms-full.txt</a>
            <a href="/sitemap.xml" className="hover:text-[#2F1AA3]">Sitemap</a>
            <a href="/api/students" className="hover:text-[#2F1AA3]">JSON API</a>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b8186]">Start</p>
          <div className="mt-3 flex flex-col gap-3 text-sm text-[#4b5054]">
            <Link href="/signup" className="hover:text-[#2F1AA3]">Create your profile</Link>
            <Link href="/login" className="hover:text-[#2F1AA3]">Student log in</Link>
            <p className="text-xs leading-5 text-[#7b8186]">Built with Next.js, Vercel, and a human-in-the-loop AI workflow.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-black/[.055] py-5">
        <div className="container-shell flex flex-col gap-2 text-xs text-[#7b8186] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Buildemics. Student data stays student-controlled.</p>
          <p>Purple is an accent. Curiosity is the point.</p>
        </div>
      </div>
    </footer>
  );
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteHeader />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
