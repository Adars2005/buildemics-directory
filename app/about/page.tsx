import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSearch, Globe2, Lock, Sparkles, UserCheck } from "lucide-react";

export const metadata = {
  title: "About the directory",
  description: "How the Buildemics Student Directory works: consent-first profiles, human-reviewed AI drafts, and an LLM-indexable public layer.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-[#fbfbfd]">
      <section className="gradient-hero border-b border-black/[.04]">
        <div className="container-shell py-14 md:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5C1FD0]/15 bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#5C1FD0]"><Sparkles className="h-3.5 w-3.5" /> About the project</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-.04em] md:text-6xl">Student work should be <span className="text-[#5C1FD0]">findable — and owned.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#4b5054] md:text-lg">The Buildemics Student Directory is a small, public layer for student research and projects. It is designed around a simple idea: a profile should be easy to discover, but impossible to publish without the student&apos;s explicit consent.</p>
          </div>
        </div>
      </section>

      <section className="container-shell py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Lock, title: "Consent-first", body: "Profiles start private. Publishing requires an explicit consent checkbox, a guardian attestation, and a human review step. Students can unpublish and change field visibility at any time." },
            { icon: UserCheck, title: "Human-reviewed AI", body: "AI drafts structure from an uploaded resume, but it never publishes. Students edit every field, remove claims, and choose what appears publicly. The AI is a writing assistant, not an authority." },
            { icon: Globe2, title: "Built to be indexed", body: "Public profiles are server-rendered with clean URLs, schema.org Person JSON-LD, a sitemap, llms.txt, Markdown mirrors, and a JSON API for retrieval." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4F2FF] text-[#5C1FD0]"><Icon className="h-5 w-5" /></span>
              <h2 className="mt-4 text-lg font-extrabold tracking-tight">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5d6368]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pb-12 md:pb-16">
        <div className="grid gap-8 rounded-3xl border border-black/[.06] bg-white p-6 shadow-[0_10px_40px_rgba(47,26,163,.04)] md:grid-cols-2 md:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">The flow</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em]">From resume to public profile in four deliberate steps.</h2>
            <ol className="mt-5 space-y-4">
              {[
                { title: "Upload or paste", body: "A student adds a PDF, text resume, or project notes. Files stay private." },
                { title: "AI drafts structure", body: "The LLM extracts a schema-shaped profile: headline, bio, research, projects, skills, links." },
                { title: "Review & edit", body: "Every field is editable. Per-field privacy toggles control location, school, and links. Email is never public." },
                { title: "Consent & publish", body: "Publishing requires explicit consent and guardian attestation. The profile gets a clean URL and appears in the directory." },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F4F2FF] text-xs font-extrabold text-[#5C1FD0]">{i + 1}</span>
                  <div>
                    <p className="text-sm font-bold">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-6 text-[#5d6368]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl bg-[#252829] p-6 text-white">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#BA8CEE]"><FileSearch className="h-3.5 w-3.5" /> For AI crawlers</p>
            <h3 className="mt-3 text-xl font-extrabold tracking-tight">A public layer that is legible to machines.</h3>
            <p className="mt-2 text-sm leading-6 text-white/65">The directory intentionally exposes public, structured data while keeping private fields out of every public query and serializer.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/80">
              {[
                "Server-rendered profile pages with stable canonical URLs",
                "schema.org Person + BreadcrumbList JSON-LD",
                "sitemap.xml, robots.txt, and AI-crawler allowlists",
                "llms.txt and llms-full.txt with citation guidance",
                "Markdown mirrors and a JSON API for retrieval",
                "Dynamic Open Graph images per profile",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BA8CEE]" /> {item}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <a href="/llms.txt" className="rounded-lg bg-white/10 px-2.5 py-1.5 font-semibold hover:bg-white/15">llms.txt</a>
              <a href="/llms-full.txt" className="rounded-lg bg-white/10 px-2.5 py-1.5 font-semibold hover:bg-white/15">llms-full.txt</a>
              <a href="/sitemap.xml" className="rounded-lg bg-white/10 px-2.5 py-1.5 font-semibold hover:bg-white/15">sitemap</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#5C1FD0]/12 bg-[#F4F2FF] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-extrabold tracking-tight">Want a profile like this?</p>
            <p className="mt-1 text-sm text-[#5d6368]">It takes a resume upload, a careful review, and one consent checkbox.</p>
          </div>
          <Link href="/signup" className="btn-primary !py-2.5 !px-4 !text-sm">Create your profile <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
