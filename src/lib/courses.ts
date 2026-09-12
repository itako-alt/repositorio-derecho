export interface Course {
  id: 'derecho-civil-2' | 'derecho-penal-3' | 'filosofia-del-derecho';
  name: string;
  description: string;
  icon: string;
}

export const courses: Course[] = [
  {
    id: 'derecho-civil-2',
    name: 'Derecho Civil II',
    description: 'Obligaciones, contratos y responsabilidad civil.',
    icon: 'briefcase',
  },
  {
    id: 'derecho-penal-3',
    name: 'Derecho Penal III',
    description: 'Teoría del delito y parte especial del Código Penal.',
    icon: 'scale',
  },
  {
    id: 'filosofia-del-derecho',
    name: 'Filosofía del Derecho',
    description: 'Corrientes, fundamentos y debates sobre la naturaleza del Derecho.',
    icon: 'landmark',
  },
];

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}
