import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { SignupForm } from "@/components/auth-form";
import { getSession } from "@/lib/session";

export const metadata = { title: "Create your profile" };

export default async function SignupPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <div className="gradient-hero min-h-[calc(100vh-68px)] py-12 md:py-20">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_460px]">
        <div className="max-w-xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#5d6368] hover:text-[#2F1AA3]">
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-[-.03em] md:text-6xl">
            Turn your work into a <span className="text-[#5C1FD0]">profile worth finding.</span>
          </h1>
          <p className="mt-5 text-lg leading-8 text-[#4b5054]">
            Upload your resume. AI drafts the structure. You review every word. Then you decide whether it goes public.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: FileText, title: "Upload", body: "PDF or text resume" },
              { icon: Sparkles, title: "Draft", body: "AI structures your work" },
              { icon: ShieldCheck, title: "Publish", body: "Only after consent" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-black/[.06] bg-white/70 p-4">
                <Icon className="h-5 w-5 text-[#5C1FD0]" />
                <p className="mt-3 text-sm font-bold">{title}</p>
                <p className="mt-1 text-xs leading-5 text-[#5d6368]">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface rounded-3xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#7b8186]">Create account</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Start with a private draft</h2>
          </div>
          <SignupForm />
          <p className="mt-5 text-center text-[11px] leading-5 text-[#7b8186]">
            By creating an account you agree to keep your profile accurate. Students under 18 must have a parent or guardian review the public profile before it is published.
          </p>
        </div>
      </div>
    </div>
  );
}
