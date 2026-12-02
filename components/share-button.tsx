"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // noop
    }
  }

  return (
    <button type="button" onClick={share} className="btn-secondary !py-2.5 !px-4 !text-sm" aria-label="Share this profile">
      {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}

export function CopyCitation({ citation }: { citation: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }
  return (
    <button type="button" onClick={copy} className="text-xs font-bold text-[#5C1FD0] hover:text-[#2F1AA3]">
      {copied ? "Copied ✓" : "Copy citation"}
    </button>
  );
}
