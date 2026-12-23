/** Servicios, en el orden de la web. Se usan en las tarjetas, el formulario y los datos para Google. */
export const SERVICES = [
  {
    id: 'fontaneria',
    name: 'Fontanería',
    text: 'Tuberías, grifería, sanitarios y desagües, tanto en una reforma completa como en un cambio puntual.',
  },
  {
    id: 'electricidad',
    name: 'Electricidad',
    text: 'Puntos de luz, enchufes, cableado e iluminación, pensados para cómo usas cada habitación.',
  },
  {
    id: 'albanileria',
    name: 'Albañilería',
    text: 'Tabiques, suelos, enlucidos y cambios de distribución para aprovechar mejor el espacio.',
  },
  {
    id: 'alicatado',
    name: 'Alicatado',
    text: 'Azulejo y pavimento en baños, cocinas y terrazas, con las juntas y los cortes bien rematados.',
  },
  {
    id: 'carpinteria',
    name: 'Carpintería',
    text: 'Puertas, armarios, rodapiés y muebles ajustados a la medida de tu casa.',
  },
  {
    id: 'pintura',
    name: 'Pintura',
    text: 'Paredes y techos, con la superficie preparada antes de dar color.',
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];
