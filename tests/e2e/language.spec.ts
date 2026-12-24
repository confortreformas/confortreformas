import { expect, test } from '@playwright/test';
import { DICTIONARIES, LANGUAGE_NAMES, type Locale } from '../../src/i18n/index.ts';

const CASES: [browser: string, locale: Locale][] = [
  ['es-ES', 'es'],
  ['en-GB', 'en'],
  ['fr-FR', 'fr'],
  ['de-AT', 'de'],
  ['ro-RO', 'ro'],
  // Idioma que la web no tiene: castellano.
  ['it-IT', 'es'],
];

for (const [browser, locale] of CASES) {
  test.describe(`navegador en ${browser}`, () => {
    test.use({ locale: browser });

    test(`la portada se abre en ${locale}`, async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(locale === 'es' ? '/' : `/${locale}/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(DICTIONARIES[locale].hero.title);
    });
  });
}

test.describe('con el navegador en inglés', () => {
  test.use({ locale: 'en-GB' });

  test('al elegir español en el desplegable, se queda en español', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/en/');
    await page.locator('.lang summary').click();
    await page.getByRole('link', { name: LANGUAGE_NAMES.es }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(DICTIONARIES.es.hero.title);
    // Y también en la visita siguiente.
    await page.goto('/aviso-legal.html');
    await page.goto('/');
    await expect(page).toHaveURL('/');
  });

  test('un enlace directo a otro idioma se respeta', async ({ page }) => {
    await page.goto('/ro/');
    await expect(page).toHaveURL('/ro/');
  });

  test('la redirección conserva la sección y la campaña del enlace', async ({ page }) => {
    await page.goto('/?utm_source=tarjeta#contacto');
    await expect(page).toHaveURL('/en/?utm_source=tarjeta#contacto');
  });
});

test('la elección del desplegable manda sobre el navegador', async ({ page }) => {
  await page.goto('/');
  await page.locator('.lang summary').click();
  await page.getByRole('link', { name: LANGUAGE_NAMES.ro }).click();
  await expect(page).toHaveURL('/ro/');
  await page.goto('/');
  await expect(page).toHaveURL('/ro/');
});

test('el desplegable se cierra con Escape y al pulsar fuera', async ({ page }) => {
  await page.goto('/');
  const summary = page.locator('.lang summary');
  const option = page.getByRole('link', { name: LANGUAGE_NAMES.de });
  await summary.click();
  await expect(option).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(option).toBeHidden();
  await summary.click();
  await page.locator('.hero__lead').click({ position: { x: 5, y: 60 } });
  await expect(option).toBeHidden();
});

test.describe('buscadores', () => {
  test.use({ locale: 'en-US', userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' });

  test('Google puede leer la portada en castellano', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(DICTIONARIES.es.hero.title);
    await expect(page).toHaveURL('/');
  });
});
