import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courseSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  date: z.coerce.date().optional(),
  /** "apunte" (por defecto) o "transcripcion" de una clase grabada. */
  kind: z.enum(['apunte', 'transcripcion']).optional().default('apunte'),
  /** Solo relevante para transcripciones: a que sesion corresponde. */
  session: z.enum(['teoria', 'practica']).optional(),
});

const quizSchema = z.object({
  mcq: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctIndex: z.number().int().min(0).max(3),
      }),
    )
    .min(1),
  fillBlank: z
    .array(
      z.object({
        // La oracion debe contener "___" donde va la palabra a adivinar.
        sentence: z.string(),
        answer: z.string(),
        // Respuestas alternativas tambien validas (sinonimos, variantes).
        accept: z.array(z.string()).optional(),
      }),
    )
    .min(1),
  /** Resumen compacto de la semana (3-5 viñetas), para repaso rapido de parcial/final. */
  summary: z.array(z.string()).optional(),
  /** Flashcards termino/definicion para repasar. */
  flashcards: z
    .array(
      z.object({
        front: z.string(),
        back: z.string(),
      }),
    )
    .optional(),
  /** Cadenas de conceptos (ej. "Causa fuente" -> "___" -> "Efecto juridico") con un eslabon en blanco. */
  diagrams: z
    .array(
      z.object({
        parts: z.array(z.string()).min(2),
        blankIndex: z.number().int().min(0),
        answer: z.string(),
        accept: z.array(z.string()).optional(),
      }),
    )
    .optional(),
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

const quizDerechoCivil2 = defineCollection({
  loader: glob({ pattern: '**/quiz.json', base: './src/content/derecho-civil-2' }),
  schema: quizSchema,
});

const quizDerechoPenal3 = defineCollection({
  loader: glob({ pattern: '**/quiz.json', base: './src/content/derecho-penal-3' }),
  schema: quizSchema,
});

const quizFilosofiaDelDerecho = defineCollection({
  loader: glob({ pattern: '**/quiz.json', base: './src/content/filosofia-del-derecho' }),
  schema: quizSchema,
});

export const collections = {
  'derecho-civil-2': derechoCivil2,
  'derecho-penal-3': derechoPenal3,
  'filosofia-del-derecho': filosofiaDelDerecho,
  'quiz-derecho-civil-2': quizDerechoCivil2,
  'quiz-derecho-penal-3': quizDerechoPenal3,
  'quiz-filosofia-del-derecho': quizFilosofiaDelDerecho,
};
