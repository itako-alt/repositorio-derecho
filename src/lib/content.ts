export const TOTAL_WEEKS = 16;

interface CourseEntry {
  id: string;
  body?: string;
  data: {
    title?: string;
    description?: string;
  };
}

export type ResourceKind = 'note' | 'slides';

export interface WeekItem {
  id: string;
  title: string;
  description?: string;
  kind: ResourceKind;
  /** URL directa al archivo PDF (solo para items de tipo "slides"). */
  pdfUrl?: string;
}

export interface Week {
  number: number;
  label: string;
  items: WeekItem[];
}

/** Deriva un titulo legible cuando el archivo .md no trae `title` en el frontmatter. */
export function resolveTitle(entry: CourseEntry): string {
  if (entry.data.title) return entry.data.title;

  const heading = entry.body?.match(/^#{1,2}\s+(.+)$/m)?.[1]?.trim();
  if (heading) return heading;

  const filename = entry.id.split('/').pop() ?? entry.id;
  return filename
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/** true si la primera linea no vacia del body ya es un H1 (para no duplicar el titulo). */
export function bodyStartsWithH1(entry: CourseEntry): boolean {
  const firstLine = (entry.body ?? '').trimStart().split('\n', 1)[0] ?? '';
  return /^#\s+/.test(firstLine);
}

export function extractWeekNumber(folder: string): number | null {
  const match = folder.match(/^semana-0*(\d{1,2})$/i);
  if (!match) return null;
  const n = Number(match[1]);
  return n >= 1 && n <= TOTAL_WEEKS ? n : null;
}

/**
 * Agrupa una lista mixta de recursos (notas .md y diapositivas .pdf) en 16
 * semanas segun la subcarpeta "semana-N" en la que viven. Los recursos que
 * no siguen esa convencion se devuelven aparte, en `unassigned`.
 */
export function groupResourcesByWeek(items: WeekItem[]): { weeks: Week[]; unassigned: WeekItem[] } {
  const weeks: Week[] = Array.from({ length: TOTAL_WEEKS }, (_, i) => ({
    number: i + 1,
    label: `Semana ${i + 1}`,
    items: [],
  }));
  const unassigned: WeekItem[] = [];

  for (const item of items) {
    const segments = item.id.split('/');
    const folder = segments.length > 1 ? segments[0] : null;
    const weekNumber = folder ? extractWeekNumber(folder) : null;

    if (weekNumber) {
      weeks[weekNumber - 1].items.push(item);
    } else {
      unassigned.push(item);
    }
  }

  for (const week of weeks) {
    week.items.sort((a, b) => a.title.localeCompare(b.title));
  }

  return { weeks, unassigned };
}
