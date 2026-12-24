/** Lógica del formulario de presupuesto, sin DOM: validar, dar formato y enviar. */
export interface Quote {
  name: string;
  phone: string;
  email: string;
  town: string;
  /** Nombres de los servicios en castellano, que es como llegan al correo. */
  services: string[];
  message: string;
  privacy: boolean;
  /** Idioma en el que se rellenó el formulario, en castellano. */
  language: string;
}

export type Field = 'name' | 'phone' | 'email' | 'message' | 'privacy';
/** Los textos de cada error están en src/i18n/<idioma>.ts › form.errors. */
export type ErrorCode = Field | 'phoneMissing';
export type Errors = Partial<Record<Field, ErrorCode>>;

/** Acepta teléfonos españoles e internacionales, con espacios, puntos o guiones. */
export function isPhone(value: string): boolean {
  const compact = value.replace(/[\s.()-]/g, '');
  return /^(?:(?:\+|00)34)?[6-9]\d{8}$/.test(compact) || /^(?:\+|00)(?!34)[1-9]\d{6,14}$/.test(compact);
}

export function validate(quote: Quote): Errors {
  const errors: Errors = {};
  if (quote.name.trim().length < 2) errors.name = 'name';
  if (!quote.phone.trim()) errors.phone = 'phoneMissing';
  else if (!isPhone(quote.phone)) errors.phone = 'phone';
  if (quote.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(quote.email.trim())) errors.email = 'email';
  if (quote.message.trim().length < 10) errors.message = 'message';
  if (!quote.privacy) errors.privacy = 'privacy';
  return errors;
}

/** Filas del correo, en castellano y sin las vacías. */
export function describe(quote: Quote): [string, string][] {
  const rows: [string, string][] = [
    ['Nombre', quote.name.trim()],
    ['Teléfono', quote.phone.trim()],
    ['Correo', quote.email.trim()],
    ['Población', quote.town.trim()],
    ['Servicios', quote.services.join(', ')],
    ['Mensaje', quote.message.trim()],
    ['Idioma del cliente', quote.language],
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
