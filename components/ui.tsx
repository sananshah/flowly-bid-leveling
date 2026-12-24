import type { ReactNode } from "react";
import { ArrowRight, Download } from "lucide-react";
import { closedJobMailto, site } from "@/lib/site";

export const container = "max-w-[1400px] mx-auto px-6 lg:px-12";
export const sectionPad = "relative py-14 lg:py-24 scroll-mt-20";
export const textLink = "underline underline-offset-4 hover:text-muted-foreground transition-colors";

const pill = "inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 sm:px-8 text-base font-medium whitespace-nowrap transition-colors group";

export function Eyebrow({ children, className = "mb-6" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-mono text-muted-foreground ${className}`}>
      <span className="w-8 h-px shrink-0 bg-foreground/30" aria-hidden="true" />
      {children}
    </p>
  );
}

export function PrimaryCta({ company, children = "Test us on 1 closed job", className = "" }: { company?: string; children?: ReactNode; className?: string }) {
  return (
    <a href={closedJobMailto(company)} className={`${pill} bg-foreground text-background hover:bg-foreground/85 ${className}`}>
      {children}
      <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export function TemplateCta({ primary = false, children = "Download free Excel template", className = "" }: { primary?: boolean; children?: ReactNode; className?: string }) {
  const tone = primary
    ? "bg-foreground text-background hover:bg-foreground/85"
    : "border border-foreground/20 bg-background/60 hover:border-foreground hover:bg-foreground/5";
  return (
    <a href={site.template} download className={`${pill} ${tone} ${className}`}>
      {children}
      <Download aria-hidden="true" className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
    </a>
  );
}

/** Two-tone section heading: statement, then a muted second line. */
export function Heading({ id, first, second }: { id?: string; first: ReactNode; second: ReactNode }) {
  return (
    <h2 id={id} className="text-4xl lg:text-6xl tracking-tight leading-[1.05]">
      {first}
      <br />
      <span className="text-muted-foreground">{second}</span>
    </h2>
  );
}
