import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({ path, title, description, index = true }: { path: string; title: string; description: string; index?: boolean }): Metadata {
  const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: "Flowly AI: commercial construction bid leveling in Excel" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index, follow: index },
    openGraph: { type: "website", locale: "en_CA", siteName: site.name, url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}
