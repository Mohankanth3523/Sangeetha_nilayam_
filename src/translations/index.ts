import { en } from './en';
import { ta } from './ta';

export const translations = { en, ta } as const;
export type Lang = keyof typeof translations;
export type { Translation } from './en';
