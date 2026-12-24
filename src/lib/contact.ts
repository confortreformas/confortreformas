import { BUSINESS } from '../config/business.ts';
import type { Locale } from '../i18n/locales.ts';

export const TEL_URL = `tel:${BUSINESS.phone.e164}`;
export const MAIL_URL = `mailto:${BUSINESS.email}`;

/** Teléfono tal y como se lee: con prefijo internacional fuera del castellano. */
export function phoneText(locale: Locale): string {
  return locale === 'es' ? BUSINESS.phone.display : `+34 ${BUSINESS.phone.display}`;
}

/** Enlace que abre un chat de WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${BUSINESS.phone.e164.replace('+', '')}?text=${encodeURIComponent(message)}`;
}
