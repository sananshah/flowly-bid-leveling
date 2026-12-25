export const site = {
  name: "Flowly AI",
  url: "https://flowly-bid-leveling.vercel.app",
  email: "sanan.shah@flowlyai.ca",
  location: "Langford, BC",
  template: "/downloads/Flowly_Commercial_Bid_Leveling_Template.xlsx",
  demoVideo: "/video/flowly-bid-leveling-demo.mp4",
  demoPoster: "/video/flowly-bid-leveling-demo-poster.jpg",
} as const;

export function mailto(subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${query.join("&")}`;
}

/** Primary CTA. Opens an email with the checklist already written. */
export function closedJobMailto(company?: string) {
  return mailto(
    company ? `Free closed-job leveling test for ${company}` : "Free closed-job leveling test",
    [
      "Hi Sanan,",
      "",
      "Here is one closed job for the free leveling test.",
      "",
      "Attached (or linked):",
      "- 1 scope sheet",
      "- 8 to 12 subcontractor quote PDFs",
      "",
      `Company: ${company ?? ""}`,
      "Trade package: ",
      "",
      "Please send the leveled Excel workbook back to this address.",
    ].join("\r\n"),
  );
}
