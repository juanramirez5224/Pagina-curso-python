import type { CourseModule } from '../types/course';
import { module1 } from './modules/module1';
import { module2 } from './modules/module2';
import { module3 } from './modules/module3';
import { moduleChemistry } from './modules/moduleChemistry';

export const courseModules: CourseModule[] = [
  module1,
  module2,
  module3,
  moduleChemistry,
];
