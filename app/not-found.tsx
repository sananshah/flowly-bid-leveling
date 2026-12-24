import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { Eyebrow, TemplateCta, container, textLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Flowly AI", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className={`${container} flex min-h-[80vh] flex-col justify-center pt-32 pb-24`}>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mb-8 text-5xl lg:text-7xl tracking-tight">This page doesn&apos;t exist.</h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <TemplateCta />
          <a href="/" className={`inline-flex min-h-11 items-center ${textLink}`}>
            Go to the homepage
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
