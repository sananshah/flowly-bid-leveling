import { container } from "./ui";

const cols = ["Flowly", "Leveling by hand", "Bid management software"] as const;

const rows: { label: string; cells: [string, string, string] }[] = [
  { label: "Who reads the quotes", cells: ["We do, every page.", "Your estimator, on bid day.", "Usually your team, inside the tool."] },
  { label: "Buried exclusions", cells: ["Plugged, with page and clause.", "Caught if there is time to reach page 2.", "Depends on what gets entered."] },
  { label: "Where it lands", cells: ["An Excel workbook you can edit.", "Your own spreadsheet.", "In the platform, often with an export."] },
  { label: "New logins", cells: ["None.", "None.", "Typically one per user."] },
  { label: "Cost", cells: ["$4,000–$8,000 setup, then $2,000–$3,500/mo, in CAD.", "Estimator hours.", "Subscription, varies by vendor."] },
];

export function Comparison() {
  return (
    <section className="relative py-14 lg:py-24 border-t border-foreground/10">
      <div className={container}>
        <h2 className="mb-8 lg:mb-10 text-4xl lg:text-5xl tracking-tight">Flowly vs leveling by hand vs bid software</h2>

        <div className="grid gap-px border-y border-foreground/10 bg-foreground/10 md:hidden">
          {rows.map((r) => (
            <div key={r.label} className="bg-background py-6">
              <h3 className="mb-3 text-2xl tracking-tight">{r.label}</h3>
              <dl className="space-y-3 text-sm leading-relaxed">
                {cols.map((c, i) => (
                  <div key={c}>
                    <dt className="font-medium">{c}</dt>
                    <dd className="text-muted-foreground">{r.cells[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="hidden md:block border border-foreground/10">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">Flowly compared with leveling by hand and bid management software</caption>
            <thead>
              <tr className="border-b border-foreground/10">
                <td className="w-1/5 p-4 lg:p-5" />
                {cols.map((c) => (
                  <th key={c} scope="col" className="p-4 lg:p-5 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-foreground/10 last:border-b-0 align-top">
                  <th scope="row" className="p-4 lg:p-5 font-medium">
                    {r.label}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={cols[i]} className={`p-4 lg:p-5 leading-relaxed ${i === 0 ? "" : "text-muted-foreground"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
