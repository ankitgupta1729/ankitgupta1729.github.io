import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    exams: z.array(z.string()).default([]),
    author: z.string().default("Ankit Gupta"),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroEmoji: z.string().default("📖"),
    heroImage: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Condensed revision notes, from the author's GATE CS/DA chatbot project.
const notes = defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/notes" }), schema: z.object({ title: z.string() }) });

export const collections = { blog, notes };
