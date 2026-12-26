import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.string(),
      role: z.string(),
      category: z.enum(['AI / LLM', 'Full-Stack', 'Systems']),
      stack: z.array(z.string()),
      outcome: z.string(),
      featured: z.boolean().default(true),
      order: z.number().default(99),
      liveUrl: z.url().optional(),
      repoUrl: z.url().optional(),
      cover: image().optional(),
      gallery: z
        .array(
          z.object({
            src: z.union([image(), z.string()]),
            title: z.string(),
            description: z.string(),
            alt: z.string().optional(),
          })
        )
        .optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
