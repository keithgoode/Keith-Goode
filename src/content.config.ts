import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const disciplines = z.array(z.string()).default([]);
const optionalStr = z
  .string()
  .transform((v) => (v.trim() === '' ? undefined : v.trim()))
  .optional();
const socialFields = {
  ogTitle: optionalStr,
  ogDescription: optionalStr,
  ogImage: optionalStr,
  ogImageAlt: optionalStr,
};
const optionalUrl = z
  .url()
  .or(z.literal(''))
  .transform((v) => (v === '' ? undefined : v))
  .optional();

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/case-studies' }),
  schema: z.object({
    title: z.string(),
    organizationPlatform: z.string().optional(),
    industry: z.string(),
    disciplines,
    summary: z.string(),
    publicSummary: z.string().optional(),
    orgType: z.string().optional(),
    scale: z.string().optional(),
    role: z.string().optional(),
    stakeholders: z.string().optional(),
    platformsTools: z.array(z.string()).default([]),
    outcomes: z.array(z.object({ metric: z.string(), label: z.string() })).default([]),
    relatedArticle: z.string().optional(),
    ...socialFields,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const videoSchema = z
  .object({
    url: z.string(),
    title: z.string(),
    description: z.string(),
    uploadDate: z.string(),
    duration: z.string().optional(),
    caption: z.string().optional(),
  })
  .optional();

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/articles' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    disciplines,
    summary: z.string(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    video: videoSchema,
    ...socialFields,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const appearances = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/appearances' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['Talk', 'Podcast', 'Video', 'Press', 'Award']),
    event: z.string().optional(),
    date: z.coerce.date(),
    datePrecision: z.enum(['day', 'month', 'year']).default('day'),
    url: optionalUrl,
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    description: z.string().optional(),
    ...socialFields,
  }),
});

export const collections = { caseStudies, articles, appearances, pages };
