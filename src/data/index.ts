// Locale-independent data. Texts live in src/i18n/ui/<locale>.json.

/** Project categories, in filter order. Labels: ui.categories[id]. */
export const CATEGORY_IDS = ["ux", "frontend", "creative-coding"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/**
 * Photo series with a hand-built page in src/pages/photography/ instead of
 * the generic roll page. They are English only, so links always point at /.
 */
export const STANDALONE_PHOTO_PAGES = ["quien-habla", "cor-coimbra"];

/** Same order as ui.about.studies. */
export const STUDIES = [
  { dates: "2022 - 2024", link: "https://fe.up.pt/estudar/mm/?lang=en" },
  {
    dates: "2018 - 2022",
    link: "https://www.ugr.es/en/study/undergraduate/bachelors-degree-information-sciences",
  },
];

export const RESUME_HREF = "/downloads/daniel_gea_resume.pdf";
