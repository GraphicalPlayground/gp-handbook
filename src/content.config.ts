import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sourceCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string().optional(),
    type: z.enum(['frontmatter', 'chapter', 'backmatter']).default('chapter')
  })
});

export const collections = {
  source: sourceCollection
};
