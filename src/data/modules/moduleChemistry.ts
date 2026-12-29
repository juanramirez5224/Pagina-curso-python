import type { CourseModule } from '../../types/course';

export const moduleChemistry: CourseModule = {
  id: 'modulo-quimica',
  number: 4,
  label: 'Módulo Química',
  shortLabel: 'MQ',
  theme: 'chemistry',
  title: 'Herramientas para Ingeniería Química',
  description:
    'Librerías y herramientas de Python orientadas a estudiantes de Ingeniería Química en CUCEI.',
  lessons: [
    {
      id: 'mq-leccion-1-1',
      number: '1.1',
      title: 'En preparación',
      sections: [],
    },
  ],
};
