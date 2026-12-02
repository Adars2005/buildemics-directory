"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { loginAction, signupAction, type AuthState } from "@/app/actions/auth";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {pending ? "Working…" : label}
      {!pending ? <ArrowRight className="h-4 w-4" /> : null}
    </button>
  );
}

export function LoginForm() {
  const [state, action] = useActionState(loginAction, {} as AuthState);
  return (
    <form action={action} className="space-y-4">
      {state.error && <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">{state.error}</p>}
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="input" placeholder="you@school.edu" defaultValue="demo@buildemics.local" />
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required minLength={8} className="input" placeholder="••••••••" defaultValue="BuildemicsDemo!2026" />
      </div>
      <SubmitButton label="Log in" />
      <p className="text-center text-sm text-[#5d6368]">
        New here? <Link href="/signup" className="font-semibold text-[#5C1FD0] hover:text-[#2F1AA3]">Create your profile</Link>
      </p>
    </form>
  );
}

export function SignupForm() {
  const [state, action] = useActionState(signupAction, {} as AuthState);
  return (
    <form action={action} className="space-y-4">
      {state.error && <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">{state.error}</p>}
      <div>
        <label htmlFor="name" className="label">Full name</label>
        <input id="name" name="name" type="text" autoComplete="name" required minLength={2} className="input" placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="signup-email" className="label">Email</label>
        <input id="signup-email" name="email" type="email" autoComplete="email" required className="input" placeholder="you@school.edu" />
      </div>
      <div>
        <label htmlFor="signup-password" className="label">Password</label>
        <input id="signup-password" name="password" type="password" autoComplete="new-password" required minLength={8} className="input" placeholder="At least 8 characters" />
      </div>
      <div className="rounded-xl border border-[#5C1FD0]/12 bg-[#F4F2FF] px-3.5 py-3 text-xs leading-5 text-[#4b3b72]">
        <span className="inline-flex items-center gap-1 font-bold"><Sparkles className="h-3.5 w-3.5" /> Private by default.</span>{" "}
        Your profile is not public until you review the AI draft, confirm consent, and press publish.
      </div>
      <SubmitButton label="Create account" />
      <p className="text-center text-sm text-[#5d6368]">
        Already have an account? <Link href="/login" className="font-semibold text-[#5C1FD0] hover:text-[#2F1AA3]">Log in</Link>
      </p>
    </form>
  );
}
