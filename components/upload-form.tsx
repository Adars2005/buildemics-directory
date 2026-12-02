"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FileUp, Loader2, Sparkles, Wand2 } from "lucide-react";
import { extractTextAction, uploadResumeAction, type ProfileActionState } from "@/app/actions/profile";

function Submit({ label, icon }: { label: string; icon: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {pending ? "Reading your resume…" : label}
    </button>
  );
}

export function UploadForm() {
  const [fileState, fileAction] = useActionState(uploadResumeAction, {} as ProfileActionState);
  const [textState, textAction] = useActionState(extractTextAction, {} as ProfileActionState);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <form action={fileAction} className="card-surface rounded-2xl p-5">
        <div className="flex items-center gap-2 text-sm font-bold"><FileUp className="h-4 w-4 text-[#5C1FD0]" /> Upload a resume</div>
        <p className="mt-2 text-sm leading-6 text-[#5d6368]">PDF, TXT, or Markdown. We extract the text, then draft a structured profile. Max 5 MB.</p>
        {fileState.error && <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{fileState.error}</p>}
        <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#5C1FD0]/25 bg-[#F4F2FF]/60 px-5 py-8 text-center transition hover:bg-[#F4F2FF]">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-[#5C1FD0] shadow-sm"><FileUp className="h-5 w-5" /></span>
          <span className="mt-3 text-sm font-bold">Choose a file</span>
          <span className="mt-1 text-xs text-[#7b8186]">PDF preferred. Text-based PDFs work best.</span>
          <input name="resume" type="file" accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown" required className="mt-4 block w-full max-w-xs text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#5C1FD0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white" />
        </label>
        <div className="mt-4"><Submit label="Extract & draft with AI" icon={<Sparkles className="h-4 w-4" />} /></div>
      </form>

      <form action={textAction} className="card-surface rounded-2xl p-5">
        <div className="flex items-center gap-2 text-sm font-bold"><Wand2 className="h-4 w-4 text-[#5C1FD0]" /> Or paste resume text</div>
        <p className="mt-2 text-sm leading-6 text-[#5d6368]">No file? Paste your resume, bio, or project notes. Great for a quick demo.</p>
        {textState.error && <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{textState.error}</p>}
        <textarea name="resumeText" rows={9} className="input mt-5 resize-y text-sm" placeholder="Paste resume text, activities, research notes, and links here…" />
        <div className="mt-4"><Submit label="Draft from text" icon={<Sparkles className="h-4 w-4" />} /></div>
      </form>
    </div>
  );
}
