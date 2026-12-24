import { FileSpreadsheet, FileText, FolderOpen } from "lucide-react";
import { CopyEmail } from "./copy-email";
import { InView } from "./in-view";
import { Eyebrow, Heading, PrimaryCta, container, sectionPad } from "./ui";

export type Step = { title: string; text: string };

const steps: Step[] = [
  { title: "Pick a closed job", text: "One where you already know who you awarded and what it really cost." },
  { title: "Email the PDFs", text: "1 scope sheet and 8–12 subcontractor quotes. A shared folder link works too." },
  { title: "Open the workbook", text: "Leveled Excel in your inbox within 24 hours. Check it against what your team did." },
];

export function StepList({ items = steps }: { items?: Step[] }) {
  return (
    <InView as="ol" className="grid grid-cols-1 md:grid-cols-3 gap-px border-y border-foreground/10 bg-foreground/10">
      {items.map((s, i) => (
        <li key={s.title} className="bg-background py-5 md:p-7">
          <div className="v-fade-up flex items-start gap-4" style={{ "--v-delay": `${i * 100}ms` } as React.CSSProperties}>
            <span className="w-9 shrink-0 text-2xl text-foreground/35">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-xl lg:text-2xl tracking-tight">{s.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          </div>
        </li>
      ))}
    </InView>
  );
}

const workbook = [
  "Base bids side by side, ranked",
  "A plug for every excluded, missing or short item",
  "Leveled totals and the new ranking",
  "An exclusion log with file, page and clause",
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className={`${sectionPad} border-t border-foreground/10`}>
      <div className={container}>
        <Eyebrow>How it works</Eyebrow>
        <Heading first="Test us on 1 closed job." second="At no charge." />
        <div className="mt-8 lg:mt-12">
          <StepList />
        </div>

        <div className="mt-12 lg:mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl lg:text-3xl tracking-tight">What to send</h3>
            <ul className="mt-5 space-y-3">
              <li className="flex items-center gap-3">
                <FileText aria-hidden="true" className="w-5 h-5 shrink-0" /> 1 scope sheet (Excel or PDF)
              </li>
              <li className="flex items-center gap-3">
                <FolderOpen aria-hidden="true" className="w-5 h-5 shrink-0" /> 8–12 subcontractor quote PDFs
              </li>
            </ul>
            <div className="mt-7 flex flex-col items-stretch sm:items-start gap-2">
              <PrimaryCta>Email 1 closed job</PrimaryCta>
              <CopyEmail />
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">The button opens an email with the checklist filled in. Attach the files and hit send.</p>
          </div>

          <div>
            <h3 className="text-2xl lg:text-3xl tracking-tight">What comes back</h3>
            <p className="mt-5 flex items-center gap-3">
              <FileSpreadsheet aria-hidden="true" className="w-5 h-5 shrink-0" /> One Excel workbook. Nothing to install or log in to.
            </p>
            <ul className="mt-5 border-t border-foreground/10">
              {workbook.map((w) => (
                <li key={w} className="border-b border-foreground/10 py-3.5 text-muted-foreground">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
