import { Question } from '../../types/exam';
import { OUTSIDE_PHYSICS } from './physics';
import { OUTSIDE_PHYSICS_EXT } from './physics_ext';
import { OUTSIDE_PHYSICS_EXT_B } from './physics_ext_b';
import { OUTSIDE_CHEMISTRY } from './chemistry';
import { OUTSIDE_CHEMISTRY_EXT } from './chemistry_ext';
import { OUTSIDE_MATHS } from './maths';
import { OUTSIDE_MATHS_EXT } from './maths_ext';

export const OUTSIDE_CUSTOM_QUESTIONS: Question[] = [
  ...OUTSIDE_PHYSICS,
  ...OUTSIDE_PHYSICS_EXT,
  ...OUTSIDE_PHYSICS_EXT_B,
  ...OUTSIDE_CHEMISTRY,
  ...OUTSIDE_CHEMISTRY_EXT,
  ...OUTSIDE_MATHS,
  ...OUTSIDE_MATHS_EXT,
];
