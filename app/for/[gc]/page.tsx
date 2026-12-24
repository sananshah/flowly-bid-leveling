import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { DemoVideo } from "@/components/demo-video";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/hero";
import { StepList } from "@/components/how-it-works";
import { LevelingSheet } from "@/components/leveling-sheet";
import { Navigation } from "@/components/navigation";
import { Eyebrow, Heading, PrimaryCta, container, sectionPad } from "@/components/ui";
import { DEMO_LABEL, apparentLow, plugs, usd } from "@/lib/demo";
import { gcAsset, gcPages } from "@/lib/gcs";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ gc: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => gcPages.map((g) => ({ gc: g.slug }));

const find = async (params: Props["params"]) => {
  const { gc } = await params;
  return gcPages.find((g) => g.slug === gc) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const gc = await find(params);
  return pageMeta({
    path: `/for/${gc.slug}`,
    title: `Prepared for ${gc.company} | Flowly AI Bid Leveling`,
    description: `A 54-second look at subcontractor bid leveling in Excel, prepared for ${gc.company}`,
    index: false,
  });
}

export default async function GcPage({ params }: Props) {
  const gc = await find(params);

  return (
    <>
      <Navigation note={`Prepared for ${gc.company} Estimating`} company={gc.company} />
      <main className="relative overflow-x-clip noise-overlay">
        <section className="relative overflow-hidden">
          <GridLines />
          <div className={`relative z-10 ${container} pt-28 pb-14 lg:pt-40 lg:pb-24 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:items-center`}>
            <div className="min-w-0">
              <div className="hero-in">
                <Eyebrow className="mb-6 lg:mb-8">{gc.locations}</Eyebrow>
              </div>
              <h1 className="mb-6 lg:mb-8 text-[clamp(2.25rem,9vw,3.5rem)] lg:text-[clamp(2.75rem,4vw,4.25rem)] leading-[0.98] tracking-tight hero-in [--hero-dur:1000ms] [--hero-y:2rem]">
                <span className="text-muted-foreground">Prepared for</span>
                <br />
                {gc.company}
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-foreground/80 hero-in [--hero-delay:150ms]">
                How we level subcontractor quotes trade by trade, catch the buried exclusions before award, and send your estimators an Excel workbook they can check and edit.
              </p>
              <div className="hero-in [--hero-delay:250ms]">
                <PrimaryCta company={gc.company} className="w-full sm:w-auto" />
                <p className="mt-4 font-mono text-sm leading-relaxed text-muted-foreground">No charge · Excel back in 24 hours · No software logins</p>
              </div>
            </div>
            <div className="min-w-0 hero-in [--hero-delay:350ms]">
              <DemoVideo src={gcAsset(gc, gc.video)} poster={gcAsset(gc, gc.poster)} label={`54-second bid leveling walkthrough prepared for ${gc.company}`} />
              <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                <strong className="font-medium text-foreground">{DEMO_LABEL}.</strong> Fictional project, bidders and prices.
              </p>
            </div>
          </div>
        </section>

        <section className={`${sectionPad} border-t border-foreground/10`}>
          <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-20 lg:items-center`}>
            <div>
              <Eyebrow>One sample trade</Eyebrow>
              <Heading first="Lowest on paper." second="Fourth once leveled." />
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
                {apparentLow.name} looked lowest at {usd(apparentLow.base)}. Page 2 of its quote excluded {usd(plugs(apparentLow))} of scope:
              </p>
              <ul className="mt-6 max-w-xl border-t border-foreground/10">
                {apparentLow.gaps.map((g) => (
                  <li key={g.csi} className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-3.5">
                    <span>
                      {g.item} <span className="block font-mono text-xs text-muted-foreground">p. 2, clause {g.clause}</span>
                    </span>
                    <span className="font-mono tabular-nums text-gap">+{usd(g.plug)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <LevelingSheet />
            </div>
          </div>
        </section>

        <section className={`${sectionPad} border-t border-foreground/10`}>
          <div className={container}>
            <Eyebrow>Free test</Eyebrow>
            <Heading first="Three steps." second="Nothing changes in how you estimate." />
            <div className="mt-8 lg:mt-12">
              <StepList />
            </div>
          </div>
        </section>

        <ClosingCta
          company={gc.company}
          template={false}
          heading={
            <>
              Test us on
              <br />1 closed job.
            </>
          }
        >
          Reply to the email this page came from, or send 1 scope sheet and 8–12 subcontractor PDFs. {gc.company} gets a leveled Excel workbook back within 24 hours, at no charge.
        </ClosingCta>
      </main>
      <Footer minimal />
    </>
  );
}
