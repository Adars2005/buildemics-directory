import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getSession } from "@/lib/session";
import { getLatestDraft, listUploads } from "@/lib/store";
import { UploadForm } from "@/components/upload-form";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Uploads" };

export default async function UploadsPage() {
  const session = await getSession();
  if (!session) return null;
  const [uploads, draft] = await Promise.all([listUploads(session.userId), getLatestDraft(session.userId)]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7b8186]">Uploads & AI draft</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">Start from what you&apos;ve already done.</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5d6368]">
          Upload a resume or paste text. We extract the details, then ask an LLM to draft a structured profile. It never publishes automatically.
        </p>
      </div>

      {draft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <p>A draft is ready to review. It was created {formatDate(draft.createdAt)} and is still private.</p>
          <Link href="/dashboard/profile" className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">Review draft <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      )}

      <UploadForm />

      <div className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)]">
        <p className="text-sm font-extrabold">Your uploads</p>
        <p className="mt-1 text-xs text-[#7b8186]">Private files are only used to draft your profile. Extracted text is stored so you can re-run a draft.</p>
        {uploads.length === 0 ? (
          <div className="mt-5 rounded-xl bg-[#F7F8FB] px-4 py-8 text-center text-sm text-[#7b8186]">
            <FileText className="mx-auto h-5 w-5" />
            <p className="mt-2">No files yet.</p>
          </div>
        ) : (
          <div className="mt-3 divide-y divide-black/[.05]">
            {uploads.map((u) => (
              <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{u.filename}</p>
                  <p className="text-xs text-[#7b8186]">{formatDate(u.createdAt)} · {(u.size / 1024).toFixed(0)} KB · {u.mimeType}</p>
                </div>
                <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${u.status === "READY" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{u.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
