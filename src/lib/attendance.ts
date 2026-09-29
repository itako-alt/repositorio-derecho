import { CLASS_SESSIONS } from './timetable';
import { CYCLE_START, CYCLE_END } from './schedule';

export type AttendanceMark = 'A' | 'F';

/**
 * Datos "semilla": lo que se veia en tu captura de Escuela Web al momento de
 * construir esto. A partir de ahi, cada marca que hagas en la pagina se
 * guarda en tu navegador (localStorage) y pisa este valor inicial.
 * Las filas que no se leian con certeza en la captura se dejaron sin marcar.
 */
const SEED: Record<string, AttendanceMark> = {
  '9083|2026-08-31': 'A',
  '9083|2026-09-07': 'F',
  '9083|2026-09-14': 'A',
  '9083|2026-09-21': 'A',
  '9083|2026-09-28': 'A',
  '9084|2026-09-02': 'A',
  '9084|2026-09-09': 'F',
  '9084|2026-09-16': 'A',
  '9084|2026-09-23': 'A',

  '10724|2026-09-01': 'A',
  '10724|2026-09-08': 'F',
  '10724|2026-09-15': 'A',
  '10724|2026-09-22': 'A',
  '10725|2026-09-03': 'A',
  '10725|2026-09-10': 'A',
  '10725|2026-09-17': 'A',
  '10725|2026-09-24': 'F',

  '10766|2026-09-02': 'A',
  '10766|2026-09-09': 'A',
  '10766|2026-09-16': 'A',
  '10766|2026-09-23': 'A',
  '10767|2026-09-03': 'A',
  '10767|2026-09-10': 'A',
  '10767|2026-09-17': 'A',
  '10767|2026-09-24': 'A',

  '6432|2026-09-04': 'F',
  '6432|2026-09-11': 'A',
  '6432|2026-09-18': 'A',
  '6432|2026-09-25': 'F',

  '10698|2026-09-02': 'A',
  '10698|2026-09-09': 'A',
  '10698|2026-09-16': 'A',
  '10698|2026-09-23': 'A',
  '10699|2026-09-02': 'A',
  '10699|2026-09-09': 'F',
  '10699|2026-09-16': 'A',

  '10758|2026-09-04': 'A',
  '10758|2026-09-11': 'F',
  '10758|2026-09-18': 'A',
  '10758|2026-09-25': 'A',
};

export interface AttendanceRow {
  nrc: string;
  type: 'Teoría' | 'Práctica';
  room?: string;
  date: string; // ISO yyyy-mm-dd
  seed: AttendanceMark | null;
}

export interface CourseAttendance {
  courseCode: string;
  courseName: string;
  rows: AttendanceRow[];
}

function toISODate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Genera cada fecha del ciclo (31/08 al fin de semana pasada/hoy) para un dia de la semana dado. */
function datesForWeekday(weekday: number, until: Date): Date[] {
  const dates: Date[] = [];
  const cursor = new Date(CYCLE_START);
  const startDow = cursor.getDay() === 0 ? 7 : cursor.getDay();
  cursor.setDate(cursor.getDate() + ((weekday - startDow + 7) % 7));

  while (cursor <= until && cursor <= CYCLE_END) {
    dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 7);
  }
  return dates;
}

/**
 * Agrupa las sesiones de cada curso (por sus NRC) y genera una fila por
 * cada fecha ya transcurrida del ciclo, combinada con el valor semilla.
 */
export function getCourseAttendance(referenceDate: Date = new Date()): CourseAttendance[] {
  const byCourse = new Map<string, CourseAttendance>();

  for (const session of CLASS_SESSIONS) {
    if (!byCourse.has(session.courseCode)) {
      byCourse.set(session.courseCode, {
        courseCode: session.courseCode,
        courseName: session.courseName,
        rows: [],
      });
    }
    const course = byCourse.get(session.courseCode)!;

    for (const date of datesForWeekday(session.day, referenceDate)) {
      const iso = toISODate(date);
      course.rows.push({
        nrc: session.nrc,
        type: session.type,
        room: session.room,
        date: iso,
        seed: SEED[`${session.nrc}|${iso}`] ?? null,
      });
    }
  }

  for (const course of byCourse.values()) {
    course.rows.sort((a, b) => a.date.localeCompare(b.date) || a.nrc.localeCompare(b.nrc));
  }

  return [...byCourse.values()];
}

export type AttendanceStatus = 'ok' | 'warning' | 'blocked';

/** Regla inferida de tu captura: <25% faltas = normal, 25-29% = observacion, 30%+ = inhabilitado. */
export function attendanceStatus(faultPct: number): AttendanceStatus {
  if (faultPct >= 30) return 'blocked';
  if (faultPct >= 25) return 'warning';
  return 'ok';
}

export const STATUS_LABEL: Record<AttendanceStatus, string> = {
  ok: 'No inhabilitado',
  warning: 'En observación',
  blocked: 'Inhabilitado',
};
