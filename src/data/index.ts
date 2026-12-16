import { Question } from '../types/exam';
import { PHYSICS_PART1 } from './physics/part1';
import { PHYSICS_PART2 } from './physics/part2';
import { PHYSICS_EXT_PART1 } from './physics/ext_part1';
import { PHYSICS_EXT_PART2 } from './physics/ext_part2';
import { PHYSICS_EXT_PART3A } from './physics/ext_part3a';
import { PHYSICS_EXT_PART3B } from './physics/ext_part3b';
import { CHEMISTRY_PART1 } from './chemistry/part1';
import { CHEMISTRY_PART2 } from './chemistry/part2';
import { CHEMISTRY_EXT_PART1 } from './chemistry/ext_part1';
import { CHEMISTRY_EXT_PART1B } from './chemistry/ext_part1b';
import { CHEMISTRY_EXT_PART2 } from './chemistry/ext_part2';
import { MATHS_PART1 } from './maths/part1';
import { MATHS_PART2 } from './maths/part2';
import { MATHS_EXT_PART1 } from './maths/ext_part1';
import { MATHS_EXT_PART2A } from './maths/ext_part2a';
import { MATHS_EXT_PART2B } from './maths/ext_part2b';
import { MATHS_EXT_PART3 } from './maths/ext_part3';
import { DAILY_QUESTIONS } from './daily';

export const BUILTIN_QUESTIONS: Question[] = [
  ...PHYSICS_PART1,
  ...PHYSICS_PART2,
  ...PHYSICS_EXT_PART1,
  ...PHYSICS_EXT_PART2,
  ...PHYSICS_EXT_PART3A,
  ...PHYSICS_EXT_PART3B,
  ...CHEMISTRY_PART1,
  ...CHEMISTRY_PART2,
  ...CHEMISTRY_EXT_PART1,
  ...CHEMISTRY_EXT_PART1B,
  ...CHEMISTRY_EXT_PART2,
  ...MATHS_PART1,
  ...MATHS_PART2,
  ...MATHS_EXT_PART1,
  ...MATHS_EXT_PART2A,
  ...MATHS_EXT_PART2B,
  ...MATHS_EXT_PART3,
  ...DAILY_QUESTIONS,
];
