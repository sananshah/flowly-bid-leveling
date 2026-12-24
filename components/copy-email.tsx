"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/lib/site";

/** Address in plain sight plus a copy button, for people whose browser has no mail app attached. */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still visible and selectable.
    }
  };

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 ${className}`}>
      <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors">
        {site.email}
      </a>
      <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        {copied ? <Check aria-hidden="true" className="w-3.5 h-3.5" /> : <Copy aria-hidden="true" className="w-3.5 h-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
      </button>
    </span>
  );
}
