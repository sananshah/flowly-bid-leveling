export type Faq = { q: string; a: string };

export const homeFaq: Faq[] = [
  {
    q: "What exactly do I send?",
    a: "One scope sheet and 8–12 subcontractor quote PDFs from a job that has already closed. Attach them to an email, or send a link to a shared folder if the files are too big. That is the whole intake.",
  },
  {
    q: "What comes back?",
    a: "One Excel workbook: base bids side by side, a plug for every scope gap, leveled totals and a new ranking. Each exclusion plug names the PDF, page and clause it came from. It is a normal .xlsx, so your team can change any number in it.",
  },
  {
    q: "What if a sub simply doesn't mention something?",
    a: "Then there is no clause to cite, and that is worth knowing. The item is marked as not stated in that sub's PDF and plugged, so you can see the difference between a sub who excluded scope and one who went quiet on it.",
  },
  {
    q: "Where do the plug values come from?",
    a: "Your scope sheet. In the demo, each scope line carries the GC's own plug value, and that is the number added when a sub leaves the line out. You can overwrite any plug.",
  },
  {
    q: "I don't want to share sub pricing. Can I still test it?",
    a: "Yes. Black out the subcontractor names before you send the PDFs. Leveling works the same on Bidder A and Bidder B. Using a closed job also means nothing live is at stake.",
  },
  {
    q: "Is this AI?",
    a: "Software reads the PDFs, yes. That is how a dozen quotes get covered inside 24 hours. You don't have to trust it blind: every exclusion plug points at the page and clause, so your estimator can check it against the sub's own words. Your team still makes the award.",
  },
  {
    q: "Does it only work for electrical?",
    a: "No. The demo is Division 26, but the method is the same for any trade with a scope sheet and a stack of quotes.",
  },
  {
    q: "What happens after the free test?",
    a: "You compare the workbook with what your team awarded and decide. If you want it on live bids, setup is $4,000–$8,000 CAD one time, then $2,000–$3,500 CAD a month. If you don't, you keep the workbook and nothing is owed.",
  },
];

export const templateFaq: Faq[] = [
  {
    q: "Do I need to give an email address?",
    a: "No. The button downloads the .xlsx file directly.",
  },
  {
    q: "Which trades does it work for?",
    a: "Any division. The scope rows are free text, so mechanical, drywall, glazing or site work all fit. The filled-in example uses Division 26 electrical.",
  },
  {
    q: "Where do plug values come from?",
    a: "You type your own value for each scope item: what it would cost you to carry that scope. The sheet adds it wherever a bidder excluded it, missed it or left it to others.",
  },
  {
    q: "What if an allowance is short?",
    a: "Set the status to Allowance short and type the shortfall in that bidder's plug cell. For example, a $95,000 allowance carried at $88,500 is a $6,500 plug.",
  },
  {
    q: "Is the example real project data?",
    a: "No. Lakeshore Commerce Centre, the five bidders, their prices and their quotes are fictional.",
  },
];
