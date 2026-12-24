"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { DEMO_LABEL, apparentLow, byLeveled, leveled, northlinePageTwo, usd, bidders } from "@/lib/demo";
import { InView } from "./in-view";
import { Eyebrow, Heading, container, sectionPad } from "./ui";

const northline = apparentLow;
const rank = byLeveled.indexOf(northline) + 1;
// Reading order on the page: clause 4, 7, 9.
const found = [...northline.gaps].sort((a, b) => a.clause! - b.clause!);
const others = bidders.filter((b) => b !== northline).flatMap((b) => b.gaps.map((g) => ({ ...g, bidder: b.name })));

export function ClauseTrace() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="exclusions" className={`${sectionPad} border-t border-foreground/10`}>
      <div className={container}>
        <Eyebrow>Exclusions</Eyebrow>
        <Heading first="The price is on page 1." second="The exclusions are on page 2." />

        <InView className="mt-10 lg:mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:items-start">
          {/* The quote */}
          <div className="border border-foreground/15 bg-white shadow-[0_24px_60px_-32px_rgba(20,16,12,0.35)]">
            <div className="flex items-center gap-2 border-b border-foreground/10 bg-background px-4 py-2.5 font-mono text-xs text-muted-foreground">
              <FileText aria-hidden="true" className="w-4 h-4 shrink-0" />
              {northline.file} · Page 2 of 2
            </div>
            <div className="px-5 sm:px-10 py-7 sm:py-10 font-paper text-[#1a1a1a]">
              <p className="mb-5 text-center font-sans text-[11px] font-medium text-gap">{DEMO_LABEL}. Fictional bidder and quote.</p>
              <p className="border-b border-[#1a1a1a] pb-2 text-base sm:text-lg font-bold">Northline Electric Ltd. - Clarifications &amp; Qualifications</p>
              <ol className="mt-5 space-y-2.5 text-[15px] leading-relaxed">
                {northlinePageTwo.map((c) => {
                  const hit = found.findIndex((g) => g.clause === c.n);
                  const dim = active !== null && active !== c.n;
                  return (
                    <li key={c.n} className={`grid grid-cols-[1.75rem_1fr] transition-opacity duration-300 ${dim ? "opacity-30" : ""}`}>
                      <span>{c.n}.</span>
                      <span>
                        {hit >= 0 ? (
                          <mark className="v-mark bg-transparent px-0.5 text-inherit" style={{ "--v-delay": `${400 + hit * 450}ms` } as React.CSSProperties}>
                            {c.text}
                          </mark>
                        ) : (
                          c.text
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* The arithmetic */}
          <div className="lg:sticky lg:top-28">
            <p className="max-w-xl text-lg leading-relaxed text-foreground/80">
              Northline came in lowest at {usd(northline.base)}. Three clauses in its own fine print hand scope back to you. Pick one to see the wording.
            </p>

            <dl className="mt-8 border-t border-foreground/10">
              <div className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-4">
                <dt>Base bid, ranked #1</dt>
                <dd className="font-mono tabular-nums">{usd(northline.base)}</dd>
              </div>
              {found.map((g, i) => {
                const on = active === g.clause;
                return (
                  <div key={g.csi} className="v-fade-up border-b border-foreground/10" style={{ "--v-delay": `${700 + i * 450}ms` } as React.CSSProperties}>
                    <dt className="sr-only">{g.item}</dt>
                    <dd>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setActive(on ? null : g.clause!)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(g.clause!)}
                        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                        className="group flex w-full items-start justify-between gap-4 py-4 text-left"
                      >
                        <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1.5">
                          <span className="block font-medium">{g.item}</span>
                          <span className="mt-0.5 block font-mono text-xs leading-relaxed text-muted-foreground">
                            CSI {g.csi} · p. 2, clause {g.clause}
                          </span>
                        </span>
                        <span className="font-mono tabular-nums text-gap">+{usd(g.plug)}</span>
                      </button>
                    </dd>
                  </div>
                );
              })}
              <div className="flex items-baseline justify-between gap-4 pt-5">
                <dt className="text-xl lg:text-2xl tracking-tight">Leveled, ranked #{rank}</dt>
                <dd className="text-3xl lg:text-5xl tracking-tight tabular-nums">{usd(leveled(northline))}</dd>
              </div>
            </dl>
            <p className="mt-5 font-mono text-xs leading-relaxed text-muted-foreground">
              {DEMO_LABEL}. Source: {northline.file}, p. 2.
            </p>
          </div>
        </InView>

        <div className="mt-14 lg:mt-24">
          <h3 className="max-w-2xl text-2xl lg:text-3xl tracking-tight">Some gaps have no clause at all. Those get plugged too.</h3>
          <InView as="ul" className="mt-6 lg:mt-8 grid gap-px border-y border-foreground/10 bg-foreground/10 md:grid-cols-3">
            {others.map((g, i) => (
              <li key={g.csi} className="bg-background py-6 md:p-7">
                <div className="v-fade-up" style={{ "--v-delay": `${i * 100}ms` } as React.CSSProperties}>
                  <p className="text-sm text-muted-foreground">{g.bidder}</p>
                  <p className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="font-medium">{g.item}</span>
                    <span className="font-mono tabular-nums text-gap">+{usd(g.plug)}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.detail}</p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                    CSI {g.csi}
                    <br />
                    {g.source}
                  </p>
                </div>
              </li>
            ))}
          </InView>
          <p className="mt-4 font-mono text-xs text-muted-foreground">{DEMO_LABEL}</p>
        </div>
      </div>
    </section>
  );
}
