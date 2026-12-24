/** Servicios, en el orden de la web. Sus textos están en src/i18n/<idioma>.ts › services.items. */
export const SERVICE_IDS = ['fontaneria', 'electricidad', 'albanileria', 'alicatado', 'carpinteria', 'pintura'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];
