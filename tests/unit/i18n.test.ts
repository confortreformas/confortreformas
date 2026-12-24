import { describe, expect, it } from 'vitest';
import { GALLERY } from '../../src/config/gallery.ts';
import { DICTIONARIES, LOCALES } from '../../src/i18n/index.ts';

/** Aplana un diccionario: { 'hero.title': '…', 'faq.items.0.question': '…' }. */
function flatten(value: unknown, prefix = ''): Record<string, string> {
  if (typeof value === 'string') return { [prefix]: value };
  return Object.assign(
    {},
    ...Object.entries(value as object).map(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key)),
  );
}

const spanish = flatten(DICTIONARIES.es);

describe.each(LOCALES)('textos en %s', (locale) => {
  const texts = flatten(DICTIONARIES[locale]);

  it('tiene los mismos textos que el castellano y ninguno vacío', () => {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(spanish).sort());
    expect(Object.entries(texts).filter(([, text]) => !text.trim())).toEqual([]);
  });

  it('el título y la descripción caben en los resultados de Google', () => {
    expect(texts['meta.title']!.length).toBeLessThanOrEqual(65);
    expect(texts['meta.description']!.length).toBeLessThanOrEqual(240);
  });

  it('describe todas las fotos de la galería', () => {
    for (const [file, caption] of Object.entries(GALLERY.captions)) expect(caption[locale], file).toBeTruthy();
  });
});

describe.each(LOCALES.filter((locale) => locale !== 'es'))('traducción al %s', (locale) => {
  it('no deja frases en castellano', () => {
    const texts = flatten(DICTIONARIES[locale]);
    const copied = Object.keys(texts).filter((key) => texts[key]!.length > 15 && texts[key] === spanish[key]);
    expect(copied).toEqual([]);
  });

  it('nombra Castellón en el título, para que se encuentre en Google', () => {
    expect(DICTIONARIES[locale].meta.title).toContain('Castellón');
  });
});

it('el rumano usa ș y ț con coma, no con cedilla', () => {
  expect(JSON.stringify(DICTIONARIES.ro)).not.toMatch(/[şţ]/i);
});
