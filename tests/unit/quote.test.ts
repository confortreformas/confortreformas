import { describe, expect, it, vi } from 'vitest';
import { whatsappUrl } from '../../src/lib/contact.ts';
import { asText, describe as rows, isPhone, send, validate, type Quote } from '../../src/lib/quote.ts';

const quote: Quote = {
  name: 'Ana Pérez',
  phone: '612 345 678',
  email: '',
  town: 'Benicàssim',
  services: ['Alicatado', 'Pintura'],
  message: 'Reformar el baño entero',
  privacy: true,
  language: 'alemán',
};

const reply = (body: unknown, ok = true) =>
  vi.fn<typeof fetch>().mockResolvedValue({ ok, json: async () => body } as Response);

describe('validación', () => {
  it('acepta una solicitud completa', () => expect(validate(quote)).toEqual({}));

  it('señala todo lo que falta', () => {
    const empty = { ...quote, name: '', phone: '', message: '', privacy: false };
    expect(validate(empty)).toEqual({ name: 'name', phone: 'phoneMissing', message: 'message', privacy: 'privacy' });
  });

  it('el correo es opcional, pero si se escribe debe ser válido', () => {
    expect(validate({ ...quote, email: 'ana@' }).email).toBeTruthy();
    expect(validate({ ...quote, email: 'ana@ejemplo.com' }).email).toBeUndefined();
  });

  it.each(['612345678', '+34 612 345 678', '0034612345678', '964-12-34-56', '+40 712 345 678'])('teléfono válido: %s', (p) =>
    expect(isPhone(p)).toBe(true),
  );
  it.each(['12345', '512345678', '+34 512 345 678', 'abc'])('teléfono no válido: %s', (p) => expect(isPhone(p)).toBe(false));
});

describe('contenido', () => {
  it('omite los campos vacíos e indica el idioma del cliente', () => {
    expect(rows(quote).map(([key]) => key)).toEqual(['Nombre', 'Teléfono', 'Población', 'Servicios', 'Mensaje', 'Idioma del cliente']);
    expect(asText(quote)).toContain('Servicios: Alicatado, Pintura');
  });

  it('el enlace de WhatsApp lleva el número y el mensaje codificado', () => {
    const url = new URL(whatsappUrl('Baño & cocina'));
    expect(url.pathname).toBe('/34624168354');
    expect(url.searchParams.get('text')).toBe('Baño & cocina');
  });
});

describe('envío', () => {
  it('manda la solicitud al correo indicado', async () => {
    const fetchMock = reply({ success: 'true' });
    await send({ ...quote, email: 'ana@ejemplo.com' }, 'destino@ejemplo.com', fetchMock);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://formsubmit.co/ajax/destino@ejemplo.com');
    expect(JSON.parse(init!.body as string)).toMatchObject({ Nombre: 'Ana Pérez', _replyto: 'ana@ejemplo.com' });
  });

  it('falla si FormSubmit responde 200 sin haber entregado el correo', async () => {
    await expect(send(quote, 'x@y.es', reply({ success: 'false' }))).rejects.toThrow('FormSubmit');
  });
});
