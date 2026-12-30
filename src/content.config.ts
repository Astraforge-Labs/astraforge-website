import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
const schema = z.object({
  title: z.string(),
  summary: z.string(),
  category: z.string(),
  status: z.string(),
  date: z.coerce.date(),
  author: z.string().default("AstraForge Labs"),
  repository: z.url().optional(),
  featured: z.boolean().default(false),
});
const collection = (name: string) =>
  defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/" + name }),
    schema,
  });
export const collections = {
  research: collection("research"),
  projects: collection("projects"),
  publications: collection("publications"),
};
