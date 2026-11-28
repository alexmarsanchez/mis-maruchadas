import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const relatos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/relatos' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    versiculo: z.string(),          // la cita, por ejemplo "Lucas 16:10"
    parafrasis: z.string(),         // el versículo dicho con tus palabras
    etiquetas: z.array(z.string()).default([]),
    lugar: z.string().optional(),
    resumen: z.string().optional(),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { relatos };
