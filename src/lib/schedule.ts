import { TOTAL_WEEKS } from './content';

// Segun el silabo (esquema_silabo_dp3.md): inicio de ciclo 31/08/2026,
// fin de ciclo 23/12/2026, Semana 1 = 31 ago - 6 sep, cada semana siguiente
// son 7 dias mas.
export const CYCLE_START = new Date(2026, 7, 31); // mes 7 = agosto (0-indexado)
export const CYCLE_END = new Date(2026, 11, 23); // mes 11 = diciembre
const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

/** Numero de semana del ciclo (1..TOTAL_WEEKS) para una fecha dada. */
export function getCurrentWeekNumber(referenceDate: Date = new Date()): number {
  const diff = referenceDate.getTime() - CYCLE_START.getTime();
  const week = Math.floor(diff / MS_PER_WEEK) + 1;
  return Math.min(Math.max(week, 1), TOTAL_WEEKS);
}

const rangeFormatter = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short' });

/** Rango de fechas ("28 sep - 4 oct") de una semana del ciclo. */
export function getWeekDateRange(weekNumber: number): string {
  const start = new Date(CYCLE_START.getTime() + (weekNumber - 1) * MS_PER_WEEK);
  const end = new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000);
  return `${rangeFormatter.format(start)} - ${rangeFormatter.format(end)}`;
}
