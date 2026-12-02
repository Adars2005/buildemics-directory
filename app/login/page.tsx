import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { LoginForm } from "@/components/auth-form";
import { getSession } from "@/lib/session";
import { demoLoginAction } from "../actions/auth";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect(session.role === "ADMIN" ? "/admin" : "/dashboard");

  return (
    <div className="gradient-hero min-h-[calc(100vh-68px)] py-12 md:py-20">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_460px]">
        <div className="max-w-xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#5d6368] hover:text-[#2F1AA3]">
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-[-.03em] md:text-6xl">
            Welcome back to <span className="text-[#5C1FD0]">your work.</span>
          </h1>
          <p className="mt-5 text-lg leading-8 text-[#4b5054]">
            Upload a resume, review what the AI understood, and decide exactly what the public sees.
          </p>
          <div className="mt-8 space-y-3 text-sm text-[#4b5054]">
            {["Consent is required before anything is public.", "You can edit every field before publishing.", "Unpublish at any time — your profile, your call."].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C1FD0]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface rounded-3xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#7b8186]">Student login</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Continue to your dashboard</h2>
          </div>
          <LoginForm />
          <div className="my-6 flex items-center gap-3 text-xs text-[#9aa0a4]">
            <span className="h-px flex-1 bg-black/10" /> or try the demo <span className="h-px flex-1 bg-black/10" />
          </div>
          <form action={demoLoginAction}>
            <button type="submit" className="btn-secondary w-full">
              <Sparkles className="h-4 w-4 text-[#5C1FD0]" /> Open demo student account
            </button>
          </form>
          <p className="mt-4 text-center text-xs leading-5 text-[#7b8186]">
            Demo login: <span className="font-semibold text-[#4b5054]">demo@buildemics.local</span> / <span className="font-semibold text-[#4b5054]">BuildemicsDemo!2026</span>
          </p>
        </div>
      </div>
    </div>
  );
}
