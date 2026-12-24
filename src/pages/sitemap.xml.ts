import type { APIRoute } from 'astro';
import { LOCALES, homeOf } from '../i18n/locales.ts';
import { path } from '../lib/paths.ts';

const PAGES = [...LOCALES.map(homeOf), 'aviso-legal.html', 'politica-privacidad.html'];

export const GET: APIRoute = ({ site }) => {
  const urls = PAGES.map((page) => `<url><loc>${new URL(path(page), site).href}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
  );
};
