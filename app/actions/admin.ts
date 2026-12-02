"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/session";
import { setFeatured } from "@/lib/store";

export async function toggleFeaturedAction(formData: FormData) {
  await requireAdmin();
  const profileId = String(formData.get("profileId") || "");
  const featured = formData.get("featured") === "true";
  if (!profileId) return;
  await setFeatured(profileId, featured);
  revalidatePath("/");
  revalidatePath("/admin");
}
