import { BUSINESS } from '../config/business.ts';

export const TEL_URL = `tel:${BUSINESS.phone.e164}`;
export const MAIL_URL = `mailto:${BUSINESS.email}`;

const GREETING = `Hola, ${BUSINESS.owner.split(' ')[0]}. He visto la web de ${BUSINESS.name} y quería pedir presupuesto para una reforma.`;

/** Enlace que abre un chat de WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(message: string = GREETING): string {
  return `https://wa.me/${BUSINESS.phone.e164.replace('+', '')}?text=${encodeURIComponent(message)}`;
}
