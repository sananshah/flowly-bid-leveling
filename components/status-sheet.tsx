"use client";

import { useState } from "react";
import { DEMO_LABEL, apparentLow, usd } from "@/lib/demo";

const STATUSES = ["Included", "Excluded", "Missing", "By others"] as const;
type Status = (typeof STATUSES)[number];

/** Working slice of the template: same rule as its plug formula (any status but Included pulls in the plug value). */
export function StatusSheet() {
  const gaps = apparentLow.gaps;
  const [status, setStatus] = useState<Status[]>(["Excluded", "Included", "Included"]);
  const plug = (i: number) => (status[i] === "Included" ? 0 : gaps[i].plug);
  const total = gaps.reduce((sum, _, i) => sum + plug(i), 0);

  return (
    <figure>
      <div className="border border-foreground/15 bg-white shadow-[0_24px_60px_-32px_rgba(20,16,12,0.35)]">
        <div className="flex items-center justify-between gap-4 border-b border-foreground/10 bg-background px-3 sm:px-4 py-2.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{apparentLow.name}</span>
          <span>Change a status</span>
        </div>
        <table className="w-full border-collapse text-[13px]">
          <caption className="sr-only">{DEMO_LABEL}. Try the template: change a scope status and watch the leveled total.</caption>
          <thead>
            <tr className="border-b border-foreground/10 text-left text-xs text-muted-foreground">
              <th scope="col" className="px-3 sm:px-4 py-2.5 font-normal">Scope item</th>
              <th scope="col" className="px-2 py-2.5 font-normal">Status</th>
              <th scope="col" className="px-3 sm:px-4 py-2.5 text-right font-normal">Plug</th>
            </tr>
          </thead>
          <tbody>
            {gaps.map((g, i) => (
              <tr key={g.csi} className="border-b border-foreground/10">
                <th scope="row" className="px-3 sm:px-4 py-3 text-left font-medium leading-snug">
                  {g.item}
                  <span className="block font-mono text-xs font-normal text-muted-foreground">{g.csi}</span>
                </th>
                <td className="px-2 py-3">
                  <select
                    aria-label={`Status of ${g.item}`}
                    value={status[i]}
                    onChange={(e) => setStatus(status.map((s, j) => (j === i ? (e.target.value as Status) : s)))}
                    className={`h-11 w-[7.25rem] cursor-pointer border border-foreground/20 bg-background px-2 text-base sm:text-[13px] transition-colors hover:border-foreground ${status[i] === "Included" ? "" : "text-gap"}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className={`px-3 sm:px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap transition-colors ${plug(i) ? "text-gap" : "text-foreground/35"}`}>
                  {plug(i) ? `+${usd(plug(i))}` : "$0"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="space-y-1.5 bg-background px-3 sm:px-4 py-4 text-[13px]">
          <div className="flex justify-between text-muted-foreground">
            <dt>Base bid</dt>
            <dd className="font-mono tabular-nums">{usd(apparentLow.base)}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>Scope and exclusion plugs</dt>
            <dd className="font-mono tabular-nums">+{usd(total)}</dd>
          </div>
          <div className="flex items-baseline justify-between pt-2">
            <dt className="text-base font-medium">Leveled total</dt>
            <dd aria-live="polite" className="text-2xl tracking-tight tabular-nums">
              {usd(apparentLow.base + total)}
            </dd>
          </div>
        </dl>
      </div>
      <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
        <strong className="font-medium text-foreground">{DEMO_LABEL}.</strong> Fictional bidder and prices.
      </figcaption>
    </figure>
  );
}
