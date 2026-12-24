import type { Locale } from './locales.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es, type Dictionary } from './es.ts';
import { fr } from './fr.ts';
import { ro } from './ro.ts';

export * from './locales.ts';
export type { Dictionary };

export const DICTIONARIES: Record<Locale, Dictionary> = { es, en, fr, de, ro };
