// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders'; // <-- Importante
import { z } from 'astro/zod'; // <-- Importante: Zod agora vem de 'astro/zod'

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(), // Usar coerce.date() é mais seguro para datas
  description: z.string().optional(),
});

// Cada coleção agora precisa de um 'loader' para saber onde buscar os arquivos
export const collections = {
  'filosofia': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/filosofia' }),
    schema: postSchema,
  }),
  'fisica': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/fisica' }),
    schema: postSchema,
  }),
    'literatura': defineCollection({
        loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/literatura' }),
        schema: postSchema,
    }),
  'matematica': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/matematica' }),
    schema: postSchema,
  }),
};