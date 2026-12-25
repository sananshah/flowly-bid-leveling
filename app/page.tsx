import { ClauseTrace } from "@/components/clause-trace";
import { ClosingCta } from "@/components/closing-cta";
import { Comparison } from "@/components/comparison";
import { DemoVideo } from "@/components/demo-video";
import { FaqSection } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { InView } from "@/components/in-view";
import { JsonLd, faqLd } from "@/components/json-ld";
import { Navigation } from "@/components/navigation";
import { Pricing } from "@/components/pricing";
import { TemplatePromo } from "@/components/template-promo";
import { Eyebrow, Heading, container, sectionPad } from "@/components/ui";
import { DEMO_LABEL } from "@/lib/demo";
import { homeFaq } from "@/lib/faq";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const title = "Commercial Bid Leveling in Excel, With Buried Exclusions Caught | Flowly AI";
const description =
  "Send 1 scope sheet and 8–12 subcontractor PDFs from a closed job. Get a leveled Excel workbook back in 24 hours, with every exclusion plug tied to its PDF page and clause. No charge, no software logins.";

export const metadata = pageMeta({ path: "/", title, description });

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Commercial construction bid leveling",
          serviceType: "Bid leveling",
          description,
          url: site.url,
          areaServed: ["Canada", "United States"],
          audience: { "@type": "BusinessAudience", audienceType: "Commercial general contractors" },
          provider: { "@type": "Organization", name: site.name, email: site.email, address: { "@type": "PostalAddress", addressLocality: "Langford", addressRegion: "BC", addressCountry: "CA" } },
        }}
      />
      <JsonLd data={faqLd(homeFaq)} />
      <Navigation />
      <main className="relative overflow-x-clip noise-overlay">
        <Hero />
        <ClauseTrace />
        <HowItWorks />

        <section id="demo" className={`${sectionPad} border-t border-foreground/10`}>
          <InView className={container}>
            <Eyebrow>Demo</Eyebrow>
            <Heading first="Five quotes in, one workbook out." second="Watch it in 54 seconds." />
            <div className="v-fade-up mt-8 lg:mt-12">
              <DemoVideo src={site.demoVideo} poster={site.demoPoster} label="54-second bid leveling walkthrough with captions" />
            </div>
            <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
              Watch the 54-second bid leveling walkthrough, an <strong className="font-medium text-foreground">{DEMO_LABEL}</strong> Division 26 demo. Fictional project, bidders and prices. Captions are on screen, so it works on mute.
            </p>
          </InView>
        </section>

        <TemplatePromo />
        <Pricing />
        <Comparison />
        <FaqSection faqs={homeFaq} first="Before you" second="send a job" />
        <ClosingCta
          heading={
            <>
              Send one job
              <br />
              you already closed.
            </>
          }
        >
          1 scope sheet and 8–12 subcontractor PDFs. You get back a leveled Excel workbook in 24 hours, with every exclusion plug tied to its PDF page and clause.
        </ClosingCta>
      </main>
      <Footer />
    </>
  );
}
