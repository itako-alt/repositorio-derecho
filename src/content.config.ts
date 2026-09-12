import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courseSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  date: z.coerce.date().optional(),
});

const derechoCivil2 = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/derecho-civil-2' }),
  schema: courseSchema,
});

const derechoPenal3 = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/derecho-penal-3' }),
  schema: courseSchema,
});

const filosofiaDelDerecho = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/filosofia-del-derecho' }),
  schema: courseSchema,
});

export const collections = {
  'derecho-civil-2': derechoCivil2,
  'derecho-penal-3': derechoPenal3,
  'filosofia-del-derecho': filosofiaDelDerecho,
};
