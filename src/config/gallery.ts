/**
 * Galería. Para cambiar las fotos, sustituye los ficheros de
 * src/assets/galeria/ y escribe aquí su descripción. Se muestran por orden
 * de nombre. Una foto sin descripción aquí hace fallar la construcción.
 */
export const GALLERY = {
  /**
   * true mientras las fotos sean genéricas: la web lo dice claramente.
   * Ponlo en false cuando sean trabajos de Leonard.
   */
  isSample: true,
  captions: {
    '01-cocina.jpg': 'Cocina con muebles de madera',
    '02-bano.jpg': 'Baño con ducha de cristal',
    '03-armario.jpg': 'Armario empotrado a medida',
    '04-suelo.jpg': 'Preparación y colocación de suelos',
    '05-pared.jpg': 'Alisado de paredes antes de pintar',
    '06-salon.jpg': 'Salón abierto con pared de color',
  } as Record<string, string>,
};
