/** Comprobaciones sobre la web construida (npm run build). */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { DICTIONARIES, LOCALES, homeOf } from '../../src/i18n/index.ts';

const DIST = join(import.meta.dirname, '../../dist');
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const read = (file: string) => readFileSync(join(DIST, file), 'utf8');
const dom = (file: string) => new JSDOM(read(file)).window.document;
const pages = (readdirSync(DIST, { recursive: true }) as string[]).filter((file) => file.endsWith('.html'));

describe.each(pages)('%s', (file) => {
  const doc = dom(file);

  it('tiene título, descripción y un solo h1', () => {
    expect(doc.title).toContain('Confort Reformas');
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
  });

  it('los enlaces internos llevan a páginas y anclas que existen', () => {
    for (const link of doc.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href')!;
      if (/^(https?|mailto|tel):/.test(href)) continue;
      const [to = '', hash] = href.split('#');
      if (to) expect(to.startsWith(`${base}/`), href).toBe(true);
      const target = to ? to.slice(base.length + 1).replace(/(^|\/)$/, '$1index.html') : file;
      expect(existsSync(join(DIST, target)), href).toBe(true);
      if (hash) expect(dom(target).getElementById(hash), href).not.toBeNull();
    }
  });

  it('no carga nada de otros dominios', () => {
    const urls = [...doc.querySelectorAll('script[src], img, iframe, link[rel="stylesheet"], link[rel="preload"]')].map(
      (el) => el.getAttribute('src') ?? el.getAttribute('href') ?? '',
    );
    for (const url of urls) expect(url).toMatch(/^\/(?!\/)/);
  });
});

describe.each(LOCALES)('portada en %s', (locale) => {
  const file = `${homeOf(locale)}index.html`;
  const doc = dom(file);

  it('declara su idioma y enlaza con todas las versiones para los buscadores', () => {
    expect(doc.documentElement.lang).toBe(locale);
    expect(doc.title).toBe(DICTIONARIES[locale].meta.title);
    const alternates = [...doc.querySelectorAll('link[rel="alternate"][hreflang]')];
    expect(alternates.map((link) => link.getAttribute('hreflang'))).toEqual([...LOCALES, 'x-default']);
    const own = alternates.find((link) => link.getAttribute('hreflang') === locale)!;
    expect(doc.querySelector('link[rel="canonical"]')!.getAttribute('href')).toBe(own.getAttribute('href'));
    expect(read('sitemap.xml')).toContain(`<loc>${own.getAttribute('href')}</loc>`);
  });

  it('el desplegable ofrece todos los idiomas y marca el actual', () => {
    expect([...doc.querySelectorAll('.lang [data-locale]')].map((a) => a.getAttribute('data-locale'))).toEqual([...LOCALES]);
    expect(doc.querySelector('.lang [aria-current]')!.getAttribute('data-locale')).toBe(locale);
  });

  it('manda los servicios en castellano al correo', () => {
    const values = [...doc.querySelectorAll('input[name="services"]')].map((box) => box.getAttribute('value'));
    expect(values).toEqual(Object.values(DICTIONARIES.es.services.items).map((item) => item.name));
  });

  it('es ligera: menos de 65 KB de HTML con los estilos incluidos', () => {
    expect(Buffer.byteLength(read(file))).toBeLessThan(65_000);
  });

  it('describe el negocio para los buscadores', () => {
    const data = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(data).toMatchObject({ '@type': 'GeneralContractor', telephone: '+34624168354', areaServed: 'Castellón' });
  });

  it('el formulario pide aceptar la privacidad, sin marcarla de antemano', () => {
    const box = doc.querySelector('input[name="privacy"]')!;
    expect(box.hasAttribute('required')).toBe(true);
    expect(box.hasAttribute('checked')).toBe(false);
  });

  it('existen el icono y la imagen para compartir', () => {
    for (const file of ['favicon.svg', 'apple-touch-icon.png', 'og-image.png']) expect(existsSync(join(DIST, file))).toBe(true);
  });
});
