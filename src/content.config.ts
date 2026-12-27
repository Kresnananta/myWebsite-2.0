import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Fixed project categories shown in filters and metadata.
 * Add a new string here whenever you need a new category.
 */
export const PROJECT_CATEGORIES = [
  'Chip Design',
  'Robotics & Embedded',
  'AI & Vision',
  'Full-Stack',
  'Systems',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.string(),
      role: z.string(),
      category: z.enum(PROJECT_CATEGORIES),
      status: z.string().optional(),
      stack: z.array(z.string()),
      metrics: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        )
        .optional(),
      links: z
        .array(
          z.object({
            label: z.string(),
            url: z.url(),
          })
        )
        .optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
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
