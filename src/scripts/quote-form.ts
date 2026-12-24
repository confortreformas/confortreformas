/** Conecta el formulario de presupuesto con la lógica de src/lib/quote.ts. */
import { BUSINESS } from '../config/business.ts';
import { whatsappUrl } from '../lib/contact.ts';
import { asText, send, validate, type ErrorCode, type Errors, type Quote } from '../lib/quote.ts';

const form = document.querySelector<HTMLFormElement>('#form-presupuesto')!;
const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
const failure = form.querySelector<HTMLElement>('[data-failure]')!;
const messages = JSON.parse(form.dataset.errors!) as Record<ErrorCode, string>;
const success = document.querySelector<HTMLElement>('[data-success]')!;

function read(): Quote {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '');
  return {
    name: text('name'),
    phone: text('phone'),
    email: text('email'),
    town: text('town'),
    services: data.getAll('services').map(String),
    message: text('message'),
    privacy: data.has('privacy'),
    language: text('language'),
  };
}

function showErrors(errors: Errors): void {
  for (const slot of form.querySelectorAll<HTMLElement>('[data-error]')) {
    const field = slot.dataset.error as keyof Errors;
    const code = errors[field];
    const message = code ? messages[code] : '';
    slot.textContent = message;
    form.querySelector(`[name="${field}"]`)?.setAttribute('aria-invalid', String(Boolean(message)));
  }
  form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  failure.hidden = true;
  const quote = read();
  const errors = validate(quote);
  showErrors(errors);
  if (Object.keys(errors).length) return;

  // Campo trampa: solo lo rellenan los robots.
  const isBot = Boolean(new FormData(form).get('_honey'));
  const label = button.textContent;
  button.disabled = true;
  button.textContent = form.dataset.sending!;
  try {
    if (!isBot) await send(quote, BUSINESS.email);
    form.hidden = true;
    success.hidden = false;
    success.focus();
  } catch {
    failure.querySelector('a')!.href = whatsappUrl(asText(quote));
    failure.hidden = false;
    failure.focus();
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
});

// Las tarjetas de servicio dejan marcado su servicio en el formulario.
for (const link of document.querySelectorAll<HTMLElement>('[data-service]')) {
  link.addEventListener('click', () => {
    const box = form.querySelector<HTMLInputElement>(`[name="services"][data-id="${link.dataset.service}"]`);
    if (box) box.checked = true;
  });
}
