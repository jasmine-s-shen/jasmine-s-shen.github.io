import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/projects",
  }),

  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    cardImage: z.string(),
    heroImage: z.string(),
    featureProject: z.boolean().default(true),
  }),
});

export const collections = { projects };