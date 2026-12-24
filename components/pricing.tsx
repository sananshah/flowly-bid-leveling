import { ArrowRight, Check } from "lucide-react";
import { closedJobMailto, mailto } from "@/lib/site";
import { InView } from "./in-view";

const plans = [
  {
    name: "Closed-job test",
    tagline: "See it on your own numbers first.",
    price: "$0",
    unit: "",
    features: ["1 scope sheet + 8–12 sub PDFs", "Leveled Excel workbook in 24 hours", "Exclusion plugs cited to page and clause", "No commitment afterwards"],
    cta: "Email 1 closed job",
    href: closedJobMailto(),
    lead: true,
  },
  {
    name: "Setup",
    tagline: "One time, once the test has earned it.",
    price: "$4,000–$8,000",
    unit: "CAD one time",
    features: ["Set up around your scope sheets", "Your plug values and divisions loaded", "Output matched to your leveling sheet"],
    cta: "Ask about setup",
    href: mailto("Bid leveling setup"),
    lead: false,
  },
  {
    name: "Bid-day retainer",
    tagline: "Ongoing, for the bids you are chasing now.",
    price: "$2,000–$3,500",
    unit: "CAD/mo",
    features: ["Sub PDFs leveled as quotes come in", "A leveled workbook per trade package", "Exclusion plugs cited to page and clause", "No software logins for your team"],
    cta: "Ask about the retainer",
    href: mailto("Bid-day retainer"),
    lead: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-14 lg:py-24 border-t border-foreground/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="mb-6 font-mono text-xs tracking-widest uppercase text-muted-foreground">Pricing</p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05]">
          Free test first.
          <br />
          <span className="text-muted-foreground">Then setup and a retainer.</span>
        </h2>

        <InView className="mt-12 lg:mt-20 grid gap-4 md:grid-cols-3 md:gap-px md:bg-foreground/10">
          {plans.map((p, i) => (
            <div key={p.name} className={`bg-background min-w-0 ${p.lead ? "md:-my-4" : ""}`}>
              <div className={`relative flex h-full flex-col p-6 lg:p-10 ${p.lead ? "border-2 border-foreground md:py-10 lg:py-14" : "border border-foreground/10 md:border-0"}`}>
                {p.lead && <span className="absolute -top-3 left-6 lg:left-10 bg-foreground px-2.5 py-1 font-mono text-xs uppercase tracking-wide text-background">Start here</span>}
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl md:text-3xl tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground lg:min-h-10">{p.tagline}</p>
                <p className="mt-6 border-b border-foreground/10 pb-7">
                  <span className={`block tracking-tight whitespace-nowrap leading-none ${p.lead ? "text-6xl" : "text-4xl md:text-[1.6rem] lg:text-[2.35rem] md:pt-4"}`}>{p.price}</span>
                  <span className="mt-2 block min-h-6 text-muted-foreground">{p.unit || "No commitment"}</span>
                </p>
                <ul className="mt-7 mb-9 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check aria-hidden="true" className="mt-0.5 w-4 h-4 shrink-0 text-foreground" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  className={`group mt-auto flex min-h-12 items-center justify-center gap-2 px-4 text-sm font-medium transition-colors ${p.lead ? "bg-foreground text-background hover:bg-foreground/85" : "border border-foreground/20 hover:border-foreground hover:bg-foreground/5"}`}
                >
                  {p.cta}
                  <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </InView>

        <p className="mt-10 lg:mt-14 mx-auto max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Prices are in CAD. Everything starts with the free closed-job test. Stop there and you owe nothing.
        </p>
      </div>
    </section>
  );
}
