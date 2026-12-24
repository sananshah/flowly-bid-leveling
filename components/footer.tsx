import { closedJobMailto, site } from "@/lib/site";
import { CopyEmail } from "./copy-email";
import { container } from "./ui";

const link = "inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground transition-colors";

const groups = [
  {
    title: "Bid leveling",
    links: [
      { name: "Exclusions", href: "/#exclusions" },
      { name: "How it works", href: "/#how-it-works" },
      { name: "54-second demo", href: "/#demo" },
      { name: "Pricing", href: "/#pricing" },
      { name: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Free",
    links: [
      { name: "Closed-job test", href: closedJobMailto() },
      { name: "About the Excel template", href: "/bid-leveling-template" },
      { name: "Download the .xlsx", href: site.template, download: true },
    ],
  },
];

/** minimal: no site links, for /for/<gc> pages. */
export function Footer({ minimal = false }: { minimal?: boolean }) {
  return (
    <footer className="relative border-t border-foreground/10">
      <div className={container}>
        {!minimal && (
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 lg:py-20 md:grid-cols-[2fr_1fr_1fr_1.4fr]">
            <div className="col-span-2 md:col-span-1">
              <p className="text-2xl tracking-tight">{site.name}</p>
              <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">Commercial construction bid leveling, delivered in Excel. For general contractors across Canada and the US.</p>
            </div>
            {groups.map((g) => (
              <div key={g.title}>
                <h2 className="text-sm font-medium">{g.title}</h2>
                <ul className="mt-3">
                  {g.links.map((l) => (
                    <li key={l.name}>
                      <a href={l.href} className={link} {...("download" in l ? { download: true } : {})}>
                        {l.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 md:col-span-1">
              <h2 className="text-sm font-medium">Contact</h2>
              <div className="mt-3 flex flex-col items-start">
                <CopyEmail />
                <p className="inline-flex min-h-11 items-center text-sm text-muted-foreground">{site.location}</p>
              </div>
            </div>
          </div>
        )}
        <div className={`flex flex-col gap-2 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between ${minimal ? "" : "border-t border-foreground/10"}`}>
          <p>
            © {new Date().getFullYear()} {site.name}, {site.location}
          </p>
          <p>Demo project, bidders and prices are fictional.</p>
        </div>
      </div>
    </footer>
  );
}
