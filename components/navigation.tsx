"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { closedJobMailto, site } from "@/lib/site";

const links = [
  { name: "Exclusions", href: "/#exclusions" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Demo", href: "/#demo" },
  { name: "Free template", href: "/bid-leveling-template" },
  { name: "Pricing", href: "/#pricing" },
  { name: "FAQ", href: "/#faq" },
];

/** note: replaces the section links with a short label (used on /for/<gc> pages). */
export function Navigation({ note, company }: { note?: string; company?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const cta = company ? closedJobMailto(company) : "/#how-it-works";

  return (
    <header className={`fixed z-50 transition-all duration-500 ${scrolled ? "top-3 left-3 right-3 md:top-4 md:left-4 md:right-4" : "top-0 left-0 right-0"}`}>
      <nav
        aria-label="Main"
        className={`relative z-50 mx-auto border transition-all duration-500 ${scrolled ? "max-w-[1200px] rounded-2xl border-foreground/10 bg-background/85 shadow-lg backdrop-blur-xl" : "max-w-[1400px] border-transparent"}`}
      >
        <div className={`flex items-center justify-between gap-4 px-5 lg:px-8 transition-all duration-500 ${scrolled ? "h-14" : "h-20"}`}>
          <a href="/" className="flex min-h-11 shrink-0 items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/flowly-logo-black.png" alt="" width={36} height={36} className={`object-contain transition-all duration-500 ${scrolled ? "h-7 w-7" : "h-9 w-9"}`} />
            <span className={`tracking-tight transition-all duration-500 ${scrolled ? "text-xl" : "text-2xl"}`}>{site.name}</span>
          </a>

          {note ? (
            <span className="hidden md:block truncate font-mono text-xs text-muted-foreground">{note}</span>
          ) : (
            <div className="hidden md:flex items-center gap-5 lg:gap-9">
              {links.map((l) => (
                <a key={l.name} href={l.href} className="group relative text-sm whitespace-nowrap text-foreground/70 hover:text-foreground transition-colors duration-300">
                  {l.name}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          )}

          <a
            href={cta}
            className={`${note ? "inline-flex" : "hidden md:inline-flex"} shrink-0 items-center rounded-full bg-foreground font-medium text-background hover:bg-foreground/85 transition-all duration-500 ${scrolled ? "h-9 px-4 text-xs" : "h-10 px-5 text-sm"}`}
          >
            Test 1 closed job
          </a>

          {!note && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="md:hidden -mr-2 inline-flex min-h-11 min-w-11 items-center justify-center"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </nav>

      {!note && (
        <div
          id="mobile-menu"
          inert={!open}
          className={`md:hidden fixed inset-0 z-40 bg-background transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <div className="flex h-dvh flex-col px-8 pt-28 pb-8">
            <div className="flex flex-1 flex-col justify-center gap-5 [@media(max-height:700px)]:gap-2">
              {links.map((l, i) => (
                <a
                  key={l.name}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`text-4xl tracking-tight transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                  style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
                >
                  {l.name}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-foreground/10 pt-8">
              <a href={closedJobMailto()} onClick={() => setOpen(false)} className="inline-flex h-14 items-center justify-center rounded-full bg-foreground font-medium text-background">
                Test us on 1 closed job
              </a>
              <a href={site.template} download className="inline-flex h-14 items-center justify-center rounded-full border border-foreground/20 font-medium">
                Download free Excel template
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
