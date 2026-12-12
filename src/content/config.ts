import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title:         z.string(),
    date:          z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    author:        z.string(),
    category:      z.string(),
    excerpt:       z.string(),
    featuredImage: z.string(),
    youtubeId:     z.string().optional(),
    draft:         z.boolean().default(false),
  }),
});

export const collections = { articles };
