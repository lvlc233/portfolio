import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    tagline: z.string(),
    year: z.string(),
    role: z.string(),
    status: z.enum(['已完成', '持续开发', '实验中']),
    featured: z.boolean().default(false),
    order: z.number(),
    tags: z.array(z.string()),
    stack: z.array(z.string()),
    links: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .optional(),
  }),
});

export const collections = { projects };
