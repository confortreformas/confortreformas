/** Idiomas de la web, sin los textos. Para añadir uno: aquí, en index.ts y un diccionario nuevo. */
export const LOCALES = ['es', 'en', 'fr', 'de', 'ro'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE = 'es' satisfies Locale;

export const LANGUAGE_NAMES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  ro: 'Română',
};

/** Clave de localStorage con el idioma elegido en el desplegable. Solo se guarda si alguien elige. */
export const LANGUAGE_KEY = 'idioma';

/** Portada de un idioma, sin el prefijo de la web: '' para el castellano, 'en/' para el inglés… */
export function homeOf(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `${locale}/`;
}
