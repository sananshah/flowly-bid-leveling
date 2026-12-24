// One entry = one personalized page at /for/<slug>. See README.md, "Add a page for a GC".
export type GcPage = {
  /** URL slug. Also the folder name under public/for/<slug>/assets/. */
  slug: string;
  /** Name exactly as the company writes it. */
  company: string;
  /** Offices, shown in the line above the headline. */
  locations: string;
  /** File names inside public/for/<slug>/assets/. */
  video: string;
  poster: string;
};

export const gcPages: GcPage[] = [
  {
    slug: "build-it-by-design",
    company: "BUILD IT By Design Inc.",
    locations: "Mississauga, ON · Calgary, AB",
    video: "sample-hiring-trigger.mp4",
    poster: "sample_build-it-by-design_poster.jpg",
  },
];

export const gcAsset = (gc: GcPage, file: string) => `/for/${gc.slug}/assets/${file}`;
