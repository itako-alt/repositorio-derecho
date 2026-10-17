import { getCollection } from 'astro:content';
import type { CollectionKey } from 'astro:content';
import { TOTAL_WEEKS, extractWeekNumber } from './content';
import type { Course } from './courses';

export function quizCollectionId(courseId: Course['id']): CollectionKey {
  return `quiz-${courseId}` as CollectionKey;
}

export interface McqQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface FillBlankQuestion {
  sentence: string;
  answer: string;
  accept?: string[];
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface ConceptDiagram {
  parts: string[];
  blankIndex: number;
  answer: string;
  accept?: string[];
}

export interface WeekQuizBank {
  mcq: McqQuestion[];
  fillBlank: FillBlankQuestion[];
  summary?: string[];
  flashcards?: Flashcard[];
  diagrams?: ConceptDiagram[];
}

/** Devuelve, para cada semana (1..16) que tenga un quiz.json, su banco de preguntas. */
export async function getQuizzesByWeek(
  courseId: Course['id'],
): Promise<Map<number, WeekQuizBank>> {
  const entries = await getCollection(quizCollectionId(courseId));
  const byWeek = new Map<number, WeekQuizBank>();

  for (const entry of entries) {
    const folder = entry.id.split('/')[0];
    const weekNumber = extractWeekNumber(folder);
    if (!weekNumber || weekNumber > TOTAL_WEEKS) continue;
    byWeek.set(weekNumber, {
      mcq: entry.data.mcq,
      fillBlank: entry.data.fillBlank,
      summary: entry.data.summary,
      flashcards: entry.data.flashcards,
      diagrams: entry.data.diagrams,
    });
  }

  return byWeek;
}

export interface WeekSummary {
  week: number;
  bullets: string[];
}

/**
 * Combina los bancos de varias semanas (para un repaso de parcial/final):
 * une todas las preguntas, flashcards y diagramas, y arma la lista de
 * resumenes compactos por semana (solo las que tienen contenido real).
 */
export async function getCombinedBank(
  courseId: Course['id'],
  weeks: number[],
): Promise<{
  mcq: McqQuestion[];
  fillBlank: FillBlankQuestion[];
  flashcards: Flashcard[];
  diagrams: ConceptDiagram[];
  summaries: WeekSummary[];
}> {
  const byWeek = await getQuizzesByWeek(courseId);
  const mcq: McqQuestion[] = [];
  const fillBlank: FillBlankQuestion[] = [];
  const flashcards: Flashcard[] = [];
  const diagrams: ConceptDiagram[] = [];
  const summaries: WeekSummary[] = [];

  for (const week of weeks) {
    const bank = byWeek.get(week);
    if (!bank) continue;
    mcq.push(...bank.mcq);
    fillBlank.push(...bank.fillBlank);
    if (bank.flashcards) flashcards.push(...bank.flashcards);
    if (bank.diagrams) diagrams.push(...bank.diagrams);
    if (bank.summary?.length) summaries.push({ week, bullets: bank.summary });
  }

  return { mcq, fillBlank, flashcards, diagrams, summaries };
}
