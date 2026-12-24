"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, FileSpreadsheet } from "lucide-react";
import { DEMO_LABEL, apparentLow, award, byBase, byLeveled, demoProject, leveled, plugs, savings, usd } from "@/lib/demo";

const DURATION = 900;
const cell = "px-2 sm:px-3 py-2.5 align-middle";
const num = "text-right font-mono tabular-nums whitespace-nowrap";

/**
 * The five demo bids, as quoted or leveled. Rows slide to their new rank when plugs go on.
 * Levels itself once shortly after load; after that the visitor drives.
 */
export function LevelingSheet({ autoLevel = true }: { autoLevel?: boolean }) {
  const [on, setOn] = useState(false);
  const [progress, setProgress] = useState(0);
  const rows = useRef(new Map<string, HTMLTableRowElement>());
  const tops = useRef(new Map<string, number>());
  const touched = useRef(false);
  const progressRef = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  const order = on ? byLeveled : byBase;

  const change = (next: boolean) => {
    if (next === on) return;
    rows.current.forEach((el, id) => tops.current.set(id, el.getBoundingClientRect().top));
    setOn(next);
  };
  const changeRef = useRef(change);
  changeRef.current = change;

  useEffect(() => {
    if (!autoLevel || !box.current) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => !touched.current && changeRef.current(true), 1700);
      },
      { threshold: 0.6 },
    );
    io.observe(box.current);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [autoLevel]);

  // Slide each row from where it was to where it now sits.
  useLayoutEffect(() => {
    if (tops.current.size === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rows.current.forEach((el, id) => {
      const before = tops.current.get(id);
      if (before === undefined) return;
      const dy = before - el.getBoundingClientRect().top;
      if (dy) el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: DURATION, easing: "cubic-bezier(0.65, 0, 0.35, 1)" });
    });
    tops.current.clear();
  }, [on]);

  // Count plugs and totals up (or back down) alongside the slide.
  useEffect(() => {
    const target = on ? 1 : 0;
    const from = progressRef.current;
    if (from === target) return;
    const set = (v: number) => {
      progressRef.current = v;
      setProgress(v);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(target);
      return;
    }
    const t0 = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, (now - t0) / DURATION));
      set(from + (target - from) * (1 - (1 - t) ** 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [on]);

  return (
    <figure ref={box}>
      <div className="border border-foreground/15 bg-white shadow-[0_24px_60px_-32px_rgba(20,16,12,0.35)]">
        <div className="flex items-center justify-between gap-3 border-b border-foreground/10 px-3 sm:px-4 py-2.5">
          <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted-foreground">
            <FileSpreadsheet aria-hidden="true" className="w-4 h-4 shrink-0 text-award" />
            <span className="truncate">{demoProject.file}</span>
          </span>
          <div role="group" aria-label="Show bids" className="flex shrink-0 rounded-full border border-foreground/15 p-0.5">
            {[
              { label: "As bid", value: false },
              { label: "Leveled", value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={on === o.value}
                onClick={() => {
                  touched.current = true;
                  change(o.value);
                }}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 after:absolute after:-inset-y-2 after:inset-x-0 ${on === o.value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full border-collapse text-[13px]">
          <caption className="sr-only">
            {DEMO_LABEL}. {demoProject.name}, {demoProject.trade}. Bids {on ? "leveled to equal scope" : "as quoted"}.
          </caption>
          <thead>
            <tr className="border-b border-foreground/10 text-left text-xs text-muted-foreground">
              <th scope="col" className={`${cell} w-9 sm:w-11 font-normal`}>
                <span className="sr-only">Rank</span>
                <span aria-hidden="true">#</span>
              </th>
              <th scope="col" className={`${cell} font-normal`}>Subcontractor</th>
              <th scope="col" className={`${cell} hidden sm:table-cell text-right font-normal`}>Base bid</th>
              <th scope="col" className={`${cell} text-right font-normal`}>Plugs</th>
              <th scope="col" className={`${cell} text-right font-normal`}>{on ? "Leveled" : "Total"}</th>
            </tr>
          </thead>
          <tbody>
            {order.map((b, i) => {
              const isAward = on && b.id === award.id;
              const fell = on && b.id === apparentLow.id;
              const p = plugs(b);
              return (
                <tr
                  key={b.id}
                  ref={(el) => {
                    if (el) rows.current.set(b.id, el);
                    else rows.current.delete(b.id);
                  }}
                  className={`relative border-b border-foreground/10 last:border-b-0 transition-colors duration-500 ${isAward ? "bg-award-tint" : "bg-white"}`}
                >
                  <td className={`${cell} font-mono tabular-nums ${isAward ? "text-award" : fell ? "text-gap" : "text-muted-foreground"}`}>{i + 1}</td>
                  <th scope="row" className={`${cell} text-left font-medium leading-snug`}>
                    {b.name}
                    <span className={`block text-xs font-normal ${isAward ? "text-award" : on && p > 0 ? "text-gap" : "text-muted-foreground"}`}>
                      {isAward ? "Recommended award" : on ? b.gapNote : b.file}
                    </span>
                  </th>
                  <td className={`${cell} ${num} hidden sm:table-cell text-muted-foreground`}>{usd(b.base)}</td>
                  <td className={`${cell} ${num} ${on && p > 0 ? "text-gap" : "text-foreground/35"}`}>{p > 0 && progress > 0 ? `+${usd(p * progress)}` : on ? "$0" : "?"}</td>
                  <td className={`${cell} ${num} font-medium ${isAward ? "text-award" : fell ? "text-gap" : ""}`}>{usd(b.base + p * progress)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p aria-live="polite" className="flex min-h-[4.25rem] items-center gap-2.5 border-t border-foreground/10 bg-background px-3 sm:px-4 py-3 text-sm leading-snug">
          {on ? (
            <>
              <Check aria-hidden="true" className="w-4 h-4 shrink-0 text-award" />
              <span>
                {award.name} is the real low at {usd(leveled(award))}. That saves <strong className="font-semibold">{usd(savings)}</strong> against {apparentLow.name}, the apparent low.
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">
              On paper, {apparentLow.name} is low by {usd(byBase[1].base - apparentLow.base)}. Nobody has read page 2 yet.
            </span>
          )}
        </p>
      </div>
      <figcaption className="mt-3 bg-background/80 font-mono text-xs leading-relaxed text-muted-foreground w-fit">
        <strong className="font-medium text-foreground">{DEMO_LABEL}.</strong> {demoProject.name}, {demoProject.trade}. Fictional project, bidders and prices.
      </figcaption>
    </figure>
  );
}
