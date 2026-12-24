# Flowly AI: Commercial Bid Leveling

Marketing site at https://flowly-bid-leveling.vercel.app. Next.js static export, no server.

```bash
npm ci
npm run dev                       # local preview
npm run build && npm run check    # what Vercel runs; output in /out
```

`npm run check` fails the deploy if a kept URL goes missing, a link breaks, a phone number appears, or demo figures lose their label.

## Where things live

| What | File |
| --- | --- |
| Email, download and video paths, CTA email text | `lib/site.ts` |
| Demo bids, plugs and clauses (totals and ranks are calculated) | `lib/demo.ts` |
| FAQ copy | `lib/faq.ts` |
| Pricing | `components/pricing.tsx` |
| Colours, type scale, animations | `app/globals.css` |

## Add a page for a GC

1. Put the video and poster in `public/for/<slug>/assets/`.
2. Copy the entry in `lib/gcs.ts` and change the five fields.
3. Push. The page is live at `/for/<slug>`, set to noindex and left out of the sitemap.

## URLs that must keep working

- `/downloads/Flowly_Commercial_Bid_Leveling_Template.xlsx`
- `/assets/flowly-bid-leveling-demo-v2.mp4`
- `/bid-leveling-template`
- `/for/build-it-by-design` and `/for/build-it-by-design/assets/sample-hiring-trigger.mp4`
