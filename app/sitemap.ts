import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// /for/<gc> pages are left out on purpose: they are private links and set to noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/` }, { url: `${site.url}/bid-leveling-template` }];
}
