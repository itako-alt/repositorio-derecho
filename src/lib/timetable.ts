export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7; // 1 = Lunes ... 7 = Domingo

export const WEEKDAY_NAMES: Record<Weekday, string> = {
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
  7: 'Domingo',
};

export interface ClassSession {
  nrc: string;
  courseCode: string;
  courseName: string;
  type: 'Teoría' | 'Práctica';
  room?: string;
  day: Weekday;
  /** Hora en formato "HH:MM" (24h). */
  start: string;
  end: string;
  /** Clase de color (ver COURSE_COLORS) para diferenciar cursos visualmente. */
  color: string;
}

interface CourseColor {
  bg: string;
  border: string;
  text: string;
  darkBg: string;
  darkBorder: string;
  darkText: string;
}

/** Un color por curso, en tonos suaves consistentes con la paleta del sitio. */
export const COURSE_COLORS: Record<string, CourseColor> = {
  'DERE-1003': {
    bg: '#eff6ff',
    border: '#93c5fd',
    text: '#1e40af',
    darkBg: '#1e2f4d',
    darkBorder: '#3b5f94',
    darkText: '#93c5fd',
  }, // azul
  'DERE-1005': {
    bg: '#fef2f2',
    border: '#fca5a5',
    text: '#991b1b',
    darkBg: '#3f2323',
    darkBorder: '#7a3a3a',
    darkText: '#fca5a5',
  }, // rojo
  'DERE-1033': {
    bg: '#f0fdf4',
    border: '#86efac',
    text: '#166534',
    darkBg: '#1c3527',
    darkBorder: '#356b46',
    darkText: '#86efac',
  }, // verde
  'HUMA-1173': {
    bg: '#faf5ff',
    border: '#d8b4fe',
    text: '#6b21a8',
    darkBg: '#332140',
    darkBorder: '#6a4382',
    darkText: '#d8b4fe',
  }, // violeta
  'HUMA-1176': {
    bg: '#fffbeb',
    border: '#fcd34d',
    text: '#92400e',
    darkBg: '#3d3011',
    darkBorder: '#7a611f',
    darkText: '#fcd34d',
  }, // ambar
  'HUMA-1177': {
    bg: '#f0f9ff',
    border: '#7dd3fc',
    text: '#0c4a6e',
    darkBg: '#173445',
    darkBorder: '#2f6786',
    darkText: '#7dd3fc',
  }, // celeste
};

export const CLASS_SESSIONS: ClassSession[] = [
  {
    nrc: '9083',
    courseCode: 'DERE-1003',
    courseName: 'Derecho Civil II: Acto Jurídico',
    type: 'Teoría',
    room: 'E301',
    day: 1,
    start: '07:00',
    end: '09:40',
    color: 'DERE-1003',
  },
  {
    nrc: '10724',
    courseCode: 'DERE-1005',
    courseName: 'Derecho Penal III: Parte Especial',
    type: 'Teoría',
    room: 'C206',
    day: 2,
    start: '08:50',
    end: '11:30',
    color: 'DERE-1005',
  },
  {
    nrc: '10698',
    courseCode: 'HUMA-1176',
    courseName: 'Ética, Ciudadanía, Discapacidad e Inclusión',
    type: 'Teoría',
    day: 3,
    start: '07:00',
    end: '08:45',
    color: 'HUMA-1176',
  },
  {
    nrc: '10699',
    courseCode: 'HUMA-1176',
    courseName: 'Ética, Ciudadanía, Discapacidad e Inclusión',
    type: 'Práctica',
    day: 3,
    start: '08:50',
    end: '10:35',
    color: 'HUMA-1176',
  },
  {
    nrc: '9084',
    courseCode: 'DERE-1003',
    courseName: 'Derecho Civil II: Acto Jurídico',
    type: 'Práctica',
    room: 'E201',
    day: 3,
    start: '12:30',
    end: '14:15',
    color: 'DERE-1003',
  },
  {
    nrc: '10766',
    courseCode: 'DERE-1033',
    courseName: 'Filosofía del Derecho',
    type: 'Teoría',
    day: 3,
    start: '14:20',
    end: '16:05',
    color: 'DERE-1033',
  },
  {
    nrc: '10725',
    courseCode: 'DERE-1005',
    courseName: 'Derecho Penal III: Parte Especial',
    type: 'Práctica',
    room: 'E101',
    day: 4,
    start: '07:00',
    end: '08:45',
    color: 'DERE-1005',
  },
  {
    nrc: '10767',
    courseCode: 'DERE-1033',
    courseName: 'Filosofía del Derecho',
    type: 'Práctica',
    day: 4,
    start: '14:20',
    end: '16:05',
    color: 'DERE-1033',
  },
  {
    nrc: '6432',
    courseCode: 'HUMA-1173',
    courseName: 'Comunicación II',
    type: 'Práctica',
    room: 'C107',
    day: 5,
    start: '07:00',
    end: '10:35',
    color: 'HUMA-1173',
  },
  {
    nrc: '10758',
    courseCode: 'HUMA-1177',
    courseName: 'Vigencia y Trascendencia del Pensamiento de A. Orrego',
    type: 'Teoría',
    room: 'E202',
    day: 5,
    start: '11:35',
    end: '12:25',
    color: 'HUMA-1177',
  },
  {
    nrc: '10759',
    courseCode: 'HUMA-1177',
    courseName: 'Vigencia y Trascendencia del Pensamiento de A. Orrego',
    type: 'Práctica',
    room: 'E202',
    day: 5,
    start: '12:30',
    end: '14:15',
    color: 'HUMA-1177',
  },
];
