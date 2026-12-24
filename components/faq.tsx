import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faq";

export function FaqSection({ faqs, first, second }: { faqs: Faq[]; first: string; second: string }) {
  return (
    <section id="faq" className="relative py-14 lg:py-24 border-t border-foreground/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-24">
        <div>
          <p className="mb-6 font-mono text-xs tracking-widest uppercase text-muted-foreground">FAQ</p>
          <h2 className="text-4xl lg:text-6xl tracking-tight leading-[1.05]">
            {first}
            <br />
            <span className="text-muted-foreground">{second}</span>
          </h2>
        </div>
        <div className="border-t border-foreground/10">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-foreground/10">
              <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 lg:py-6 [&::-webkit-details-marker]:hidden">
                <span className="text-xl lg:text-2xl tracking-tight">{f.q}</span>
                <Plus aria-hidden="true" className="mt-1 w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 pr-10 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
