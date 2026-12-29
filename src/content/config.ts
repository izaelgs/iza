import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url().optional(),
    github: z.string().url().optional(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    status: z.enum(['active', 'discontinued']).default('active'),
    order: z.number().default(0),
  }),
});

export const collections = { projects };