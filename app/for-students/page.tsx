import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileUp, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "For students",
  description: "Build a consent-first public profile from your resume in minutes. AI drafts, you review, you decide what is public.",
  alternates: { canonical: "/for-students" },
};

const faqs = [
  {
    q: "Is my email or phone number public?",
    a: "No. Email is never rendered publicly. The public serializer only exposes fields you explicitly mark as visible. Phone numbers and private contact details are not part of the public schema.",
  },
  {
    q: "Does AI publish my profile automatically?",
    a: "No. AI creates a private draft. You review and edit every field, confirm consent, and press publish yourself. You can unpublish at any time.",
  },
  {
    q: "Who can see my school and location?",
    a: "Only if you turn those visibility toggles on. They are separate controls, and you can change them later without republishing your whole profile.",
  },
  {
    q: "Can I use this without a resume?",
    a: "Yes. Paste a bio, project notes, or a list of activities. The same private draft flow applies.",
  },
];

export default function ForStudentsPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-[#fbfbfd]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="gradient-hero border-b border-black/[.04]">
        <div className="container-shell grid items-center gap-10 py-14 md:grid-cols-[1.1fr_.9fr] md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5C1FD0]/15 bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#5C1FD0]"><Sparkles className="h-3.5 w-3.5" /> For students</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-.04em] md:text-6xl">Your work, in your words, <span className="text-[#5C1FD0]">on your terms.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#4b5054] md:text-lg">Upload a resume. Get a structured draft. Edit it until it sounds like you. Then choose exactly what becomes public.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary">Create your profile <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/login" className="btn-secondary">Try the demo</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-black/[.06] bg-white p-6 shadow-[0_16px_50px_rgba(47,26,163,.08)]">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">What you control</p>
            <div className="mt-4 space-y-3">
              {[
                "The bio, headline, and every claim",
                "Whether school, grade, location, and links are public",
                "Consent and guardian attestation before publishing",
                "Unpublish or change visibility at any time",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 rounded-xl bg-[#F7F8FB] px-3.5 py-3 text-sm leading-6">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C1FD0]" /> {item}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#5C1FD0]/12 bg-[#F4F2FF] px-3.5 py-3 text-xs leading-5 text-[#4b3b72]">
              <ShieldCheck className="h-4 w-4 shrink-0" /> Email is always private. Nothing publishes without consent.
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: FileUp, title: "1. Bring your work", body: "Upload a PDF or paste your resume text. Add projects, research, skills, and links." },
            { icon: Sparkles, title: "2. Get a private draft", body: "AI extracts a structured profile. You keep the parts that are accurate and rewrite the rest." },
            { icon: ShieldCheck, title: "3. Publish with consent", body: "Set per-field privacy, check both consent boxes, and publish to a clean URL." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
              <Icon className="h-5 w-5 text-[#5C1FD0]" />
              <h2 className="mt-3 text-base font-extrabold">{title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-[#5d6368]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="grid gap-8 rounded-3xl border border-black/[.06] bg-white p-6 shadow-[0_10px_40px_rgba(47,26,163,.04)] md:grid-cols-[.8fr_1.2fr] md:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Questions</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em]">The short answers.</h2>
            <p className="mt-2 text-sm leading-6 text-[#5d6368]">If something is still unclear, the directory is intentionally small and inspectable — start with a private draft.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-black/[.07] bg-[#fcfcfd] px-4 py-3">
                <summary className="cursor-pointer list-none text-sm font-bold">{f.q}</summary>
                <p className="mt-2 text-sm leading-6 text-[#5d6368]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
