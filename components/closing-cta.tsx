import type { ReactNode } from "react";
import { AsciiStructure } from "./ascii-structure";
import { CopyEmail } from "./copy-email";
import { InView } from "./in-view";
import { PrimaryCta, TemplateCta, container } from "./ui";

export function ClosingCta({ heading, children, company, template = true }: { heading: ReactNode; children: ReactNode; company?: string; template?: boolean }) {
  return (
    <section className="relative py-14 lg:py-24">
      <InView className={container}>
        <div className="v-fade-up relative overflow-hidden border border-foreground">
          <div aria-hidden="true" className="absolute top-0 right-0 w-12 h-12 lg:w-32 lg:h-32 border-b border-l border-foreground/10" />
          <div aria-hidden="true" className="absolute bottom-0 left-0 w-12 h-12 lg:w-32 lg:h-32 border-t border-r border-foreground/10" />
          <div className="relative flex items-center justify-between gap-12 px-6 sm:px-8 lg:px-16 py-12 lg:py-20">
            <div className="min-w-0 flex-1">
              <h2 className="mb-6 lg:mb-8 text-4xl lg:text-7xl tracking-tight leading-[0.98]">{heading}</h2>
              <p className="mb-8 lg:mb-10 max-w-xl text-xl leading-relaxed text-muted-foreground">{children}</p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
                <PrimaryCta company={company} />
                {template && <TemplateCta />}
              </div>
              <CopyEmail className="mt-4" />
              <p className="mt-2 font-mono text-sm leading-relaxed text-muted-foreground">No charge · Excel back in 24 hours · No software logins</p>
            </div>
            <div className="hidden lg:block w-[440px] h-[480px] shrink-0">
              <AsciiStructure shape="crane" fontSize={13} step={0.05} />
            </div>
          </div>
        </div>
      </InView>
    </section>
  );
}
