import type { Page } from '@playwright/test';
import { DICTIONARIES, type Locale } from '../../src/i18n/index.ts';

/** Simula FormSubmit y corta el resto de internet: los tests nunca mandan correos de verdad. */
export async function mockEmail(page: Page, success: boolean): Promise<Record<string, string>[]> {
  const sent: Record<string, string>[] = [];
  await page.route(/^https?:\/\/(?!localhost)/, (route) => {
    if (!route.request().url().includes('formsubmit.co')) return route.abort();
    if (route.request().method() === 'POST') sent.push(route.request().postDataJSON());
    return route.fulfill({
      json: { success: String(success) },
      headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
    });
  });
  return sent;
}

/** Rellena los campos obligatorios usando las etiquetas de ese idioma. */
export async function fillForm(page: Page, locale: Locale = 'es'): Promise<void> {
  const t = DICTIONARIES[locale].form;
  await page.getByLabel(t.name, { exact: true }).fill('Ana Pérez');
  await page.getByLabel(t.phone, { exact: true }).fill('612 345 678');
  await page.getByLabel(t.message).fill('Quiero reformar el baño');
  await page.getByRole('checkbox', { name: t.privacyLink }).check();
}
