import type { APIRoute } from 'astro';
import { path } from '../lib/paths.ts';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(path('sitemap.xml'), site).href}\n`);
