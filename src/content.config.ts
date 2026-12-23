import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workTypeEnum = z.enum(['App', 'Game', 'Web', 'Book', 'Product']);

const portfolio = defineCollection({
  loader: glob({
    pattern: '**/index.{md,mdx}',
    base: './src/content/portfolio',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      client: z.string(),
      clientKind: z.enum(['client', 'personal']).default('personal'),
      role: z.string(),
      type: workTypeEnum,
      year: z.union([z.number().int(), z.string()]),
      status: z.enum(['released', 'in-progress']).default('released'),
      order: z.number().default(100),
      thumb: image(),
      preview: image(),
      previewAlt: z.string().optional(),
      appStoreUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      supportAnchor: z.string().optional(),
    }),
});

const devlog = defineCollection({
  loader: glob({
    pattern: '**/index.{md,mdx}',
    base: './src/content/devlog',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      project: z.string(),
      role: z.string().default('Dev Note'),
      type: workTypeEnum.default('App'),
      status: z.enum(['released', 'in-progress']).default('released'),
      summary: z.string(),
      thumbnail: image(),
      thumbnailAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { portfolio, devlog };
