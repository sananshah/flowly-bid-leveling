import { InView } from "./in-view";
import { StatusSheet } from "./status-sheet";
import { Eyebrow, Heading, TemplateCta, container, sectionPad, textLink } from "./ui";

export function TemplatePromo() {
  return (
    <section id="template" className={`${sectionPad} border-t border-foreground/10`}>
      <InView className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-20 lg:items-center`}>
        <div>
          <Eyebrow>Free template</Eyebrow>
          <Heading first="Rather level it yourself?" second="Take our Excel sheet." />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
            Five bidders, 25 scope rows, formulas already built. Set a status on each scope item and the sheet adds the plug, totals the bid and re-ranks everyone.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-5">
            <TemplateCta primary />
            <a href="/bid-leveling-template" className={`inline-flex min-h-11 items-center justify-center text-sm ${textLink}`}>
              See what&apos;s inside
            </a>
          </div>
          <p className="mt-4 font-mono text-sm text-muted-foreground">.xlsx · No sign-up</p>
        </div>
        <div className="v-fade-up min-w-0">
          <StatusSheet />
        </div>
      </InView>
    </section>
  );
}
