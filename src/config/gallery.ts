import type { Locale } from '../i18n/locales.ts';

/**
 * Galería. Para cambiar las fotos, sustituye los ficheros de
 * src/assets/galeria/ y escribe aquí su descripción. Se muestran por orden de
 * nombre. La descripción en castellano es obligatoria; en un idioma que falte
 * se muestra la castellana.
 */
export const GALLERY: {
  isSample: boolean;
  captions: Record<string, { es: string } & Partial<Record<Locale, string>>>;
} = {
  /**
   * true mientras las fotos sean genéricas: la web lo dice claramente.
   * Ponlo en false cuando sean obras de Confort Reformas.
   */
  isSample: true,
  captions: {
    '01-cocina.jpg': {
      es: 'Cocina con muebles de madera',
      en: 'Kitchen with wooden units',
      fr: 'Cuisine avec meubles en bois',
      de: 'Küche mit Holzmöbeln',
      ro: 'Bucătărie cu mobilier din lemn',
    },
    '02-bano.jpg': {
      es: 'Baño con ducha de cristal',
      en: 'Bathroom with glass shower',
      fr: 'Salle de bains avec douche vitrée',
      de: 'Bad mit Glasdusche',
      ro: 'Baie cu duș din sticlă',
    },
    '03-armario.jpg': {
      es: 'Armario empotrado a medida',
      en: 'Made-to-measure fitted wardrobe',
      fr: 'Placard encastré sur mesure',
      de: 'Einbauschrank nach Maß',
      ro: 'Dulap încastrat la comandă',
    },
    '04-suelo.jpg': {
      es: 'Preparación y colocación de suelos',
      en: 'Floor preparation and laying',
      fr: 'Préparation et pose de sols',
      de: 'Vorbereitung und Verlegung von Böden',
      ro: 'Pregătirea și montarea pardoselilor',
    },
    '05-pared.jpg': {
      es: 'Alisado de paredes antes de pintar',
      en: 'Smoothing walls before painting',
      fr: 'Lissage des murs avant peinture',
      de: 'Wände glätten vor dem Anstrich',
      ro: 'Netezirea pereților înainte de zugrăvit',
    },
    '06-salon.jpg': {
      es: 'Salón abierto con pared de color',
      en: 'Open living room with a coloured wall',
      fr: 'Salon ouvert avec mur coloré',
      de: 'Offenes Wohnzimmer mit farbiger Wand',
      ro: 'Living deschis cu perete colorat',
    },
  },
};
