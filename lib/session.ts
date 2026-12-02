import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { findUserById } from "./store";

const COOKIE_NAME = "buildemics_session";

function secretKey() {
  const secret = process.env.AUTH_SECRET || "dev-secret-change-me";
  return new TextEncoder().encode(secret);
}

export type SessionPayload = { userId: string; email: string; role: "STUDENT" | "ADMIN"; name: string };

export async function getSession(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, secretKey());
    const userId = payload.userId as string | undefined;
    if (!userId) return null;
    const user = await findUserById(userId);
    if (!user) return null;
    return { userId: user.id, email: user.email, role: user.role, name: user.name };
  } catch {
    return null;
  }
}

export async function requireUser() {
  const session = await getSession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") throw new Error("FORBIDDEN");
  return session;
}

export { COOKIE_NAME, secretKey };
