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

export interface WeekQuizBank {
  mcq: McqQuestion[];
  fillBlank: FillBlankQuestion[];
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
    byWeek.set(weekNumber, { mcq: entry.data.mcq, fillBlank: entry.data.fillBlank });
  }

  return byWeek;
}
