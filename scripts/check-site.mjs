// Runs after `next build` (locally and on Vercel). Fails the build if a kept URL, link or content rule breaks.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const errors = [];
const fail = (msg) => errors.push(msg);

/** Same lookup Vercel does with cleanUrls: exact file, then <path>.html, then index.html. */
const resolves = (url) => {
  const p = join(out, decodeURIComponent(url.split(/[?#]/)[0]));
  return [p, `${p}.html`, join(p, "index.html")].some((f) => existsSync(f) && statSync(f).isFile() && statSync(f).size > 0);
};

// 1. URLs that are already in the wild and must keep working.
for (const url of [
  "/",
  "/bid-leveling-template",
  "/downloads/Flowly_Commercial_Bid_Leveling_Template.xlsx",
  "/assets/flowly-bid-leveling-demo-v2.mp4",
  "/for/build-it-by-design",
  "/for/build-it-by-design/assets/sample-hiring-trigger.mp4",
]) {
  if (!resolves(url)) fail(`Missing URL: ${url}`);
}

const pages = readdirSync(out, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".html"));

for (const page of pages) {
  const html = readFileSync(join(out, page), "utf8");

  // 2. Every internal link and asset resolves, and every #hash exists.
  for (const [, url] of html.matchAll(/(?:href|src|poster)="(\/(?!\/)[^"]*)"/g)) {
    if (!resolves(url)) fail(`${page}: broken link ${url}`);
  }
  for (const [, path, hash] of html.matchAll(/href="(\/?)#([^"]+)"/g)) {
    const target = path ? readFileSync(join(out, "index.html"), "utf8") : html;
    if (!target.includes(`id="${hash}"`)) fail(`${page}: missing anchor #${hash}`);
  }

  // 3. This site stands alone: email only, no phone numbers, no other business.
  const banned = [
    [/(?<![@\w.])(?:www\.)?flowlyai\.ca/i, "link or mention of another Flowly site"],
    [/tel:|\(\d{3}\)\s?\d{3}[-.\s]\d{4}/i, "phone number"],
    [/receptionist|phone answering|answering service|voicemail|plumber|hvac|roofer/i, "wording from another business"],
  ];
  for (const [re, why] of banned) {
    const hit = html.match(re);
    if (hit) fail(`${page}: ${why} ("${hit[0]}")`);
  }

  // 4. Demo numbers never appear without their label.
  if (/Northline|Westmark/.test(html) && !html.includes("Illustrative Demo Data")) fail(`${page}: demo figures without the Illustrative Demo Data label`);
}

if (errors.length) {
  console.error(`check-site: ${errors.length} problem(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`check-site: ${pages.length} pages OK`);
