/** Lógica del formulario de presupuesto, sin DOM: validar, dar formato y enviar. */
import { SERVICES } from '../config/services.ts';

export interface Quote {
  name: string;
  phone: string;
  email: string;
  town: string;
  services: string[];
  message: string;
  privacy: boolean;
}

export type Field = 'name' | 'phone' | 'email' | 'message' | 'privacy';
export type Errors = Partial<Record<Field, string>>;

/** Acepta teléfonos españoles e internacionales, con espacios, puntos o guiones. */
export function isPhone(value: string): boolean {
  const compact = value.replace(/[\s.()-]/g, '');
  return /^(?:(?:\+|00)34)?[6-9]\d{8}$/.test(compact) || /^(?:\+|00)(?!34)[1-9]\d{6,14}$/.test(compact);
}

export function validate(quote: Quote): Errors {
  const errors: Errors = {};
  if (quote.name.trim().length < 2) errors.name = 'Escribe tu nombre.';
  if (!quote.phone.trim()) errors.phone = 'Escribe un teléfono para poder llamarte.';
  else if (!isPhone(quote.phone)) errors.phone = 'Revisa el teléfono: debe tener 9 cifras.';
  if (quote.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(quote.email.trim()))
    errors.email = 'Revisa el correo: debe ser como nombre@ejemplo.com.';
  if (quote.message.trim().length < 10) errors.message = 'Cuéntanos en una frase qué quieres reformar.';
  if (!quote.privacy) errors.privacy = 'Marca la casilla para que podamos usar tus datos y contestarte.';
  return errors;
}

/** Filas del correo, en castellano y sin las vacías. */
export function describe(quote: Quote): [string, string][] {
  const services = SERVICES.filter((s) => quote.services.includes(s.id)).map((s) => s.name);
  const rows: [string, string][] = [
    ['Nombre', quote.name.trim()],
    ['Teléfono', quote.phone.trim()],
    ['Correo', quote.email.trim()],
    ['Población', quote.town.trim()],
    ['Servicios', services.join(', ')],
    ['Mensaje', quote.message.trim()],
  ];
  return rows.filter(([, value]) => value);
}

/** La misma solicitud como texto, para mandarla por WhatsApp si falla el correo. */
export function asText(quote: Quote): string {
  return ['Solicitud de presupuesto', ...describe(quote).map(([key, value]) => `${key}: ${value}`)].join('\n');
}

/** Envía la solicitud al correo de Leonard a través de FormSubmit. Lanza un error si no se entrega. */
export async function send(quote: Quote, email: string, fetchImpl: typeof fetch = fetch): Promise<void> {
  const response = await fetchImpl(`https://formsubmit.co/ajax/${email}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `Presupuesto web: ${quote.name.trim()}`,
      _template: 'table',
      _captcha: 'false',
      ...(quote.email.trim() ? { _replyto: quote.email.trim() } : {}),
      ...Object.fromEntries(describe(quote)),
    }),
  });
  const result = (await response.json()) as { success?: unknown };
  // FormSubmit contesta 200 con success "false" si, por ejemplo, el correo no está activado.
  if (!response.ok || String(result.success) !== 'true') throw new Error(`FormSubmit: ${JSON.stringify(result)}`);
}
