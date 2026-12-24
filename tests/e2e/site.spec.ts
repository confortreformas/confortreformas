import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { DICTIONARIES, LOCALES, homeOf } from '../../src/i18n/index.ts';
import { fillForm, mockEmail } from './fixtures.ts';

test('la solicitud se envía y se confirma', async ({ page }) => {
  const sent = await mockEmail(page, true);
  await page.goto('/');
  await page.getByRole('link', { name: 'Pedir presupuesto de alicatado' }).click();
  await expect(page.getByRole('checkbox', { name: 'Alicatado' })).toBeChecked();
  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await expect(page.getByRole('heading', { name: 'Solicitud enviada' })).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ Nombre: 'Ana Pérez', Servicios: 'Alicatado' });
});

test('si el correo falla, ofrece mandar lo escrito por WhatsApp', async ({ page }) => {
  await mockEmail(page, false);
  await page.goto('/');
  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  const link = page.getByRole('link', { name: 'Mándalo por WhatsApp' });
  await expect(link).toBeVisible();
  expect(decodeURIComponent((await link.getAttribute('href'))!)).toContain('Quiero reformar el baño');
  await expect(page.getByLabel('Nombre')).toHaveValue('Ana Pérez');
});

test('sin rellenar, marca los errores y no envía nada', async ({ page }) => {
  const sent = await mockEmail(page, true);
  await page.goto('/');
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await expect(page.getByText('Escribe tu nombre.')).toBeVisible();
  await expect(page.getByLabel('Nombre')).toBeFocused();
  expect(sent).toHaveLength(0);
});

test('WhatsApp está siempre a la vista', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('complementary', { name: 'Contacto rápido' }).getByRole('link', { name: 'WhatsApp' });
  await expect(button).toBeInViewport();
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(button).toBeInViewport();
  await expect(button).toHaveAttribute('href', /^https:\/\/wa\.me\/34624168354\?text=/);
});

for (const path of [...LOCALES.map((locale) => `/${homeOf(locale)}`), '/aviso-legal.html', '/politica-privacidad.html']) {
  test(`${path} es accesible y no se desborda a lo ancho`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    // En móvil innerWidth crece con el contenido: hay que comparar con el ancho real de la pantalla.
    for (const width of [page.viewportSize()!.width, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `a ${width} px`).toBeLessThanOrEqual(width);
    }
  });
}

for (const locale of LOCALES) {
  test(`el formulario funciona en ${locale} y avisa del idioma del cliente`, async ({ page }) => {
    const t = DICTIONARIES[locale].form;
    const sent = await mockEmail(page, true);
    await page.goto(`/${homeOf(locale)}`);
    await page.getByRole('button', { name: t.submit }).click();
    await expect(page.getByText(t.errors.phoneMissing)).toBeVisible();
    await fillForm(page, locale);
    await page.getByRole('button', { name: t.submit }).click();
    await expect(page.getByRole('heading', { name: t.successTitle })).toBeVisible();
    expect(sent[0]!['Idioma del cliente']).toBe(new Intl.DisplayNames('es', { type: 'language' }).of(locale));
  });
}
