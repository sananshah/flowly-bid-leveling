import { ClosingCta } from "@/components/closing-cta";
import { FaqSection } from "@/components/faq";
import { Footer } from "@/components/footer";
import { GridLines } from "@/components/hero";
import { InView } from "@/components/in-view";
import { JsonLd, faqLd } from "@/components/json-ld";
import { Navigation } from "@/components/navigation";
import { StatusSheet } from "@/components/status-sheet";
import { Eyebrow, Heading, TemplateCta, container, sectionPad, textLink } from "@/components/ui";
import { DEMO_LABEL, apparentLow, award, byLeveled, demoProject, leveled, plugs, savings, usd } from "@/lib/demo";
import { templateFaq } from "@/lib/faq";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  path: "/bid-leveling-template",
  title: "Free Commercial Bid-Leveling Excel Template (Exclusion Plugs + Auto-Ranking) | Flowly AI",
  description:
    "Free commercial bid-leveling Excel template for general contractors. Compare 5 subcontractors, plug excluded scope, and rank by leveled total. Direct .xlsx download, no sign-up.",
});

const features = [
  { title: "Status dropdowns", text: "Included, Excluded, Missing, By others or Allowance short, per bidder and per scope item." },
  { title: "Automatic plugs", text: "Excluded, missing and by-others items pull in your plug value. Type over any cell to override it." },
  { title: "Two rankings", text: "Rank by base bid and rank by leveled total, one above the other, so you can see who moved." },
  { title: "Delta vs. low", text: "How far each leveled bid sits above the lowest one, plus a count of scope gaps per bidder." },
  { title: "Source columns", text: "PDF name, page and a note for every item, so a plug can be traced back to the quote." },
  { title: "Summary row", text: "Apparent low, leveled low, the gap between them and the recommended award, at the top." },
];

const howTo = [
  "Type the scope items from your bid scope sheet, with a plug value for each.",
  "Enter each subcontractor's name and base bid.",
  "Go through the quotes and set a status for every scope item.",
  "Read the leveled totals and ranks. Note the PDF page beside each plug.",
];

export default function TemplatePage() {
  return (
    <>
      <JsonLd data={faqLd(templateFaq)} />
      <Navigation />
      <main className="relative overflow-x-clip noise-overlay">
        <section className="relative overflow-hidden">
          <GridLines />
          <div className={`relative z-10 ${container} pt-28 pb-14 lg:pt-44 lg:pb-24 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20 lg:items-center`}>
            <div className="min-w-0">
              <div className="hero-in">
                <Eyebrow className="mb-6 lg:mb-8">Free .xlsx, no sign-up</Eyebrow>
              </div>
              <h1 className="mb-6 lg:mb-8 text-[clamp(2.25rem,9vw,3.5rem)] lg:text-[clamp(2.75rem,4.2vw,4.5rem)] leading-[0.98] tracking-tight hero-in [--hero-dur:1000ms] [--hero-y:2rem]">
                Free commercial <span className="whitespace-nowrap">bid-leveling</span> Excel template
              </h1>
              <p className="mb-8 max-w-xl text-lg lg:text-xl leading-relaxed text-foreground/80 hero-in [--hero-delay:150ms]">
                Put up to five subcontractor bids side by side, add back the scope each one left out, and see who is lowest once every bid covers the same work.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-5 hero-in [--hero-delay:250ms]">
                <TemplateCta primary>Download the template</TemplateCta>
                <a href="/#demo" className={`inline-flex min-h-11 items-center justify-center text-sm ${textLink}`}>
                  Watch the 54-second demo
                </a>
              </div>
              <p className="mt-4 font-mono text-sm leading-relaxed text-muted-foreground hero-in [--hero-delay:300ms]">Opens in Excel, Google Sheets or LibreOffice</p>
            </div>
            <div className="min-w-0 hero-in [--hero-delay:350ms]">
              <StatusSheet />
            </div>
          </div>
        </section>

        <section id="inside" className={`${sectionPad} border-t border-foreground/10`}>
          <div className={container}>
            <Eyebrow>What&apos;s inside</Eyebrow>
            <Heading first="The formulas are built." second="You type the scope and the bids." />
            <InView as="ul" className="mt-8 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px border-y border-foreground/10 bg-foreground/10">
              {features.map((f, i) => (
                <li key={f.title} className="bg-background py-6 sm:p-7">
                  <div className="v-fade-up" style={{ "--v-delay": `${(i % 3) * 100}ms` } as React.CSSProperties}>
                    <h3 className="text-xl lg:text-2xl tracking-tight">{f.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{f.text}</p>
                  </div>
                </li>
              ))}
            </InView>

            <div className="mt-14 lg:mt-20 grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <h3 className="text-2xl lg:text-3xl tracking-tight">Tab 1: blank template</h3>
                <p className="mt-2 text-muted-foreground">Five subcontractors, 25 scope rows. How to use it:</p>
                <ol className="mt-6 border-t border-foreground/10">
                  {howTo.map((s, i) => (
                    <li key={s} className="flex gap-4 border-b border-foreground/10 py-4 leading-relaxed">
                      <span className="w-6 shrink-0 text-foreground/35">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl tracking-tight">Tab 2: filled-in example</h3>
                <p className="mt-2 text-muted-foreground">
                  {demoProject.name}, {demoProject.trade}, with a citation log.
                </p>
                <dl className="mt-6 border-t border-foreground/10">
                  {[
                    [`${apparentLow.name}, as bid`, usd(apparentLow.base), "ranked #1"],
                    ["Exclusions on page 2 of its quote", `+${usd(plugs(apparentLow))}`, "3 plugs"],
                    [`${apparentLow.name}, leveled`, usd(leveled(apparentLow)), `ranked #${byLeveled.indexOf(apparentLow) + 1}`],
                    [`${award.name}, leveled`, usd(leveled(award)), `ranked #1, ${usd(savings)} lower`],
                  ].map(([label, value, note]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-4">
                      <dt>
                        {label}
                        <span className="block text-sm text-muted-foreground">{note}</span>
                      </dt>
                      <dd className="font-mono tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  <strong className="font-medium text-foreground">{DEMO_LABEL}.</strong> Fictional project, bidders and prices.
                </p>
              </div>
            </div>
          </div>
        </section>

        <FaqSection faqs={templateFaq} first="Template" second="questions" />
        <ClosingCta
          heading={
            <>
              Or have us
              <br />
              fill it in.
            </>
          }
          template={false}
        >
          Send 1 scope sheet and 8–12 subcontractor PDFs from a closed job. You get a leveled Excel workbook back in 24 hours, with every exclusion plug tied to its PDF page and clause.
        </ClosingCta>
      </main>
      <Footer />
    </>
  );
}
