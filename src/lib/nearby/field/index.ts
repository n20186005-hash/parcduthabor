import type { NearbyLocale } from '../types';
import culture from './culture';
import gardens from './gardens';
import heritage from './heritage';
import squares from './squares';

type FieldCopy = readonly [
  tagline: string,
  introduction: string,
  firstStop: string,
  secondStop: string,
  question: string,
  answer: string,
  practicalTip?: string,
];

export const fieldCopy: Record<string, Record<NearbyLocale, FieldCopy>> = {
  ...gardens,
  ...heritage,
  ...culture,
  ...squares,
};
