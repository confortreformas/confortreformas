import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Simula FormSubmit y corta el resto de internet: los tests nunca mandan correos de verdad. */
async function mockEmail(page: Page, success: boolean): Promise<Record<string, string>[]> {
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

async function fill(page: Page): Promise<void> {
  await page.getByLabel('Nombre').fill('Ana Pérez');
  await page.getByLabel('Teléfono', { exact: true }).fill('612 345 678');
  await page.getByLabel('Cuéntanos tu reforma').fill('Quiero reformar el baño');
  await page.getByRole('checkbox', { name: /política de privacidad/ }).check();
}

test('la solicitud se envía y se confirma', async ({ page }) => {
  const sent = await mockEmail(page, true);
  await page.goto('/');
  await page.getByRole('link', { name: 'Pedir presupuesto de alicatado' }).click();
  await expect(page.getByRole('checkbox', { name: 'Alicatado' })).toBeChecked();
  await fill(page);
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await expect(page.getByRole('heading', { name: 'Solicitud enviada' })).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ Nombre: 'Ana Pérez', Servicios: 'Alicatado' });
});

test('si el correo falla, ofrece mandar lo escrito por WhatsApp', async ({ page }) => {
  await mockEmail(page, false);
  await page.goto('/');
  await fill(page);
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

for (const path of ['/', '/aviso-legal.html', '/politica-privacidad.html']) {
  test(`${path} es accesible y no se desborda a lo ancho`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
