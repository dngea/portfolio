import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    collection: z.string(),
    technologies: z.array(z.string()),
    img: z.string(),
    videos: z.array(z.string()).optional(),
    videoCaption: z.array(z.string()).optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        }),
      )
      .optional(),
    gallery: z.array(z.string()).optional(),
    warning: z.boolean().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({
    pattern: "*.{md,mdx}",
    base: "./src/content/publications",
  }),

  schema: z.object({
    title: z.string(),
    publisher: z.string(),
    keywords: z.string(),
    date: z.coerce.date(),
    img: z.string(),
    link: z.string(),
  }),
});

const photography = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/photography" }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    roll: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date(),
    img: z.string(),
    photoCount: z.number().optional(),
  }),
});

/*
 * Translations live in a locale subfolder next to the English original
 * (projects/es/chroma.md) and only carry the fields that change; the rest
 * is merged from the original. See src/i18n/content.ts.
 */
const translations = (base: string) =>
  glob({ pattern: "{es,de,pt}/*.{md,mdx}", base });

const projectsI18n = defineCollection({
  loader: translations("./src/content/projects"),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    videoCaption: z.array(z.string()).optional(),
    links: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .optional(),
  }),
});

const publicationsI18n = defineCollection({
  loader: translations("./src/content/publications"),
  schema: z.object({
    title: z.string().optional(),
    publisher: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

const photographyI18n = defineCollection({
  loader: translations("./src/content/photography"),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = {
  projects,
  publications,
  photography,
  projectsI18n,
  publicationsI18n,
  photographyI18n,
};
