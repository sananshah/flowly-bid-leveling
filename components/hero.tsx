import { AsciiStructure } from "./ascii-structure";
import { CopyEmail } from "./copy-email";
import { LevelingSheet } from "./leveling-sheet";
import { Eyebrow, PrimaryCta, TemplateCta, container, textLink } from "./ui";

/** Faint drafting grid behind a hero. */
export function GridLines() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={`h${i}`} className="absolute inset-x-0 h-px bg-foreground/10" style={{ top: `${12.5 * (i + 1)}%` }} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <div key={`v${i}`} className="absolute inset-y-0 w-px bg-foreground/10" style={{ left: `${8.33 * (i + 1)}%` }} />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="hidden lg:block absolute -right-10 top-1/2 -translate-y-1/2 w-[min(860px,58vw)] h-[860px] opacity-35 pointer-events-none">
        <AsciiStructure shape="frame" step={0.034} />
      </div>
      <GridLines />

      <div className={`relative z-10 w-full ${container} pt-28 pb-8 lg:pt-36 lg:pb-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-x-14 xl:gap-x-20 lg:items-center`}>
        <div className="min-w-0">
          <div className="hero-in">
            <Eyebrow className="mb-6 lg:mb-8">For commercial general contractors</Eyebrow>
          </div>
          <h1 className="mb-6 lg:mb-8 text-[clamp(2.375rem,10.4vw,4rem)] lg:text-[clamp(2.75rem,4.35vw,4.75rem)] leading-[0.98] tracking-tight hero-in [--hero-dur:1000ms] [--hero-y:2rem]">
            Bid leveling in Excel.
            <br />
            Buried exclusions,
            <br />
            caught and priced.
          </h1>
          <p className="mb-7 lg:mb-8 max-w-xl text-lg lg:text-xl leading-relaxed text-foreground/80 hero-in [--hero-delay:150ms]">
            Send a scope sheet and the sub quotes. Get back one workbook with every bid side by side, missing scope plugged in, and each exclusion tied to the PDF page and clause it came from.
          </p>
          <div className="hero-in [--hero-delay:250ms]">
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <PrimaryCta />
              <TemplateCta />
            </div>
            <p className="mt-4 font-mono text-sm leading-relaxed text-muted-foreground">No charge · Excel back in 24 hours · No software logins</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Email 1 scope sheet + 8–12 subcontractor PDFs to <CopyEmail />
            </p>
          </div>
        </div>

        <div className="min-w-0 mt-10 lg:mt-0 hero-in [--hero-delay:350ms]">
          <LevelingSheet />
        </div>
      </div>

      <div className={`relative z-10 w-full ${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-10 lg:pb-14 hero-in [--hero-delay:400ms]`}>
        <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-muted-foreground">Built in Langford, BC · For $5M–$75M GCs in Canada and the US</p>
        <a href="#demo" className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>
          Watch the 54-second demo
        </a>
      </div>
    </section>
  );
}
