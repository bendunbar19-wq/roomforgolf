import { defineCollection, z } from "astro:content";

const guides = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.string().optional(),
    placeholder: z.boolean().optional(),
  }),
});

export const collections = { guides };
