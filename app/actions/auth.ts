"use server";

import { redirect } from "next/navigation";
import { clearSessionCookie, createSessionCookie, signIn, signUp } from "@/lib/auth";
import { loginSchema, signupSchema } from "@/lib/validators";

export type AuthState = { error?: string };

function rethrowNext(e: unknown) {
  if (e && typeof e === "object" && "digest" in e && typeof (e as { digest?: unknown }).digest === "string" && (e as { digest: string }).digest.startsWith("NEXT_REDIRECT")) throw e;
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "Enter a valid email and an 8+ character password." };
  try {
    const user = await signIn(parsed.data.email, parsed.data.password);
    await createSessionCookie({ userId: user.id, email: user.email, role: user.role, name: user.name });
    redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");
  } catch (e) {
    rethrowNext(e);
    return { error: e instanceof Error ? e.message : "Could not sign in." };
  }
}

export async function signupAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "Enter your name, a valid email, and an 8+ character password." };
  try {
    const user = await signUp(parsed.data.name, parsed.data.email, parsed.data.password);
    await createSessionCookie({ userId: user.id, email: user.email, role: user.role, name: user.name });
    redirect("/dashboard");
  } catch (e) {
    rethrowNext(e);
    return { error: e instanceof Error ? e.message : "Could not create your account." };
  }
}

export async function demoLoginAction() {
  const user = await signIn(
    process.env.DEMO_STUDENT_EMAIL || "demo@buildemics.local",
    process.env.DEMO_STUDENT_PASSWORD || "BuildemicsDemo!2026",
  );
  await createSessionCookie({ userId: user.id, email: user.email, role: user.role, name: user.name });
  redirect("/dashboard");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}
