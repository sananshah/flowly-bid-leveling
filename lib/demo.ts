// Illustrative Demo Data. The project, bidders, prices and clauses are fictional.
// Totals and ranks are calculated from base bids and gaps, so the page can't drift out of sync.
// The same figures are in the second tab of the downloadable workbook and in the demo video.

export const DEMO_LABEL = "Illustrative Demo Data";

export const demoProject = {
  name: "Lakeshore Commerce Centre",
  trade: "Division 26 Electrical",
  file: "Flowly_Bid_Leveling_Div26.xlsx",
} as const;

export type Gap = {
  kind: "Excluded" | "Not stated" | "Allowance short";
  csi: string;
  item: string;
  plug: number;
  source: string;
  clause?: number;
  detail: string;
};

export type Bidder = {
  id: string;
  name: string;
  file: string;
  base: number;
  gapNote: string;
  gaps: Gap[];
};

export const bidders: Bidder[] = [
  {
    id: "northline",
    name: "Northline Electric Ltd.",
    file: "sub_A_northline.pdf",
    base: 418_500,
    gapNote: "3 exclusions, p. 2",
    gaps: [
      {
        kind: "Excluded",
        csi: "28 31 00",
        item: "Fire alarm conduit",
        plug: 40_500,
        source: "sub_A_northline.pdf, p. 2",
        clause: 9,
        detail: "Fire alarm system conduit and rough-in is excluded from this proposal.",
      },
      {
        kind: "Excluded",
        csi: "26 05 44",
        item: "Concrete transformer pad",
        plug: 28_500,
        source: "sub_A_northline.pdf, p. 2",
        clause: 4,
        detail: "We exclude the concrete transformer pad for the pad-mounted utility transformer.",
      },
      {
        kind: "Excluded",
        csi: "26 05 00",
        item: "After-hours utility tie-in",
        plug: 19_500,
        source: "sub_A_northline.pdf, p. 2",
        clause: 7,
        detail: "Utility shutdown and the after-hours / night power tie-in for the new service is excluded.",
      },
    ],
  },
  {
    id: "apex",
    name: "Apex Power Solutions",
    file: "sub_C_apex.pdf",
    base: 445_000,
    gapNote: "ATS + permits missing",
    gaps: [
      {
        kind: "Not stated",
        csi: "26 36 00",
        item: "Automatic transfer switch (ATS)",
        plug: 31_500,
        source: "sub_C_apex.pdf, not stated",
        detail: "On the scope sheet. Never mentioned anywhere in Apex's quote.",
      },
      {
        kind: "Not stated",
        csi: "01 41 00",
        item: "Electrical permits",
        plug: 9_000,
        source: "sub_C_apex.pdf, not stated",
        detail: "Also missing from the quote, with no line saying the scope is complete.",
      },
    ],
  },
  {
    id: "westmark",
    name: "Westmark Electric Ltd.",
    file: "sub_E_westmark.pdf",
    base: 454_800,
    gapNote: "Full scope",
    gaps: [],
  },
  {
    id: "harbour",
    name: "Harbour City Electrical Inc.",
    file: "sub_B_harbour.pdf",
    base: 462_000,
    gapNote: "Allowance short",
    gaps: [
      {
        kind: "Allowance short",
        csi: "26 51 00",
        item: "Lighting fixture allowance",
        plug: 6_500,
        source: "sub_B_harbour.pdf, p. 1",
        detail: "Harbour City carried $88,500. The scope sheet asked for $95,000.",
      },
    ],
  },
  {
    id: "summit",
    name: "Summit Electrical Contractors",
    file: "sub_D_summit.pdf",
    base: 558_000,
    gapNote: "Full scope",
    gaps: [],
  },
];

export const plugs = (b: Bidder) => b.gaps.reduce((sum, g) => sum + g.plug, 0);
export const leveled = (b: Bidder) => b.base + plugs(b);

export const byBase = [...bidders].sort((a, b) => a.base - b.base);
export const byLeveled = [...bidders].sort((a, b) => leveled(a) - leveled(b));

export const apparentLow = byBase[0];
export const award = byLeveled[0];
export const savings = leveled(apparentLow) - leveled(award);

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;

/** Page 2 of the demo quote, as it appears in the demo video. */
export const northlinePageTwo: { n: number; text: string }[] = [
  { n: 1, text: "Pricing is based on a continuous eight (8) hour day shift, Monday to Friday." },
  { n: 2, text: "Lead times for switchgear are currently 14-18 weeks from approved shop drawings." },
  { n: 3, text: "Price assumes free and clear access to the electrical room and loading dock." },
  { n: 4, text: "We exclude the concrete transformer pad for the pad-mounted utility transformer; this is assumed to be by the civil contractor." },
  { n: 5, text: "Cutting, coring and firestopping of rated assemblies by others." },
  { n: 6, text: "Warranty is one (1) year from substantial completion." },
  { n: 7, text: "Utility shutdown and the after-hours / night power tie-in for the new service is excluded; any premium time required by the utility shall be by others." },
  { n: 8, text: "Payment terms: net 30 days from invoice, subject to statutory holdback." },
  { n: 9, text: "Fire alarm system conduit and rough-in is excluded from this proposal. Fire alarm devices and verification are by the fire alarm vendor." },
  { n: 10, text: "Bonding, if required, is available at 1.5% additional." },
];
