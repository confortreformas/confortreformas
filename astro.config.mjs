import { defineConfig } from 'astro/config';

/**
 * La dirección pública llega de fuera: la CI la lee de GitHub Pages, así que
 * al poner un dominio propio no hay que tocar el código.
 */
export default defineConfig({
  site: process.env.SITE_URL || 'https://confortreformas.github.io',
  base: process.env.BASE_PATH || '/',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
