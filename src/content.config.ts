import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  /** Visible H1. */
  title: z.string(),
  /** <title> tag; keep it under ~60 characters. */
  metaTitle: z.string(),
  description: z.string(),
  /** Short label for cards, breadcrumbs and llms.txt. */
  label: z.string(),
  /** Direct answer to the page's question, shown first. */
  intro: z.string(),
  order: z.number(),
  published: z.coerce.date(),
  updated: z.coerce.date(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
});

const load = (folder: string) => glob({ pattern: '*.md', base: `./src/content/${folder}` });

export const collections = {
  servicios: defineCollection({ loader: load('servicios'), schema }),
  guias: defineCollection({ loader: load('guias'), schema }),
};
