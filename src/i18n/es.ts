import type { ServiceId } from '../config/services.ts';
import type { ErrorCode } from '../lib/quote.ts';

/** Todos los textos visibles de la portada. El castellano es la referencia: los demás idiomas siguen este tipo. */
export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    sections: string;
    footer: string;
    services: string;
    process: string;
    gallery: string;
    contact: string;
    quote: string;
    askQuote: string;
    language: string;
    legal: string;
    privacy: string;
  };
  hero: { title: string; lead: string; whatsapp: string; callback: string; callbackLink: string };
  services: {
    title: string;
    intro: string;
    /** Texto del enlace para lectores de pantalla, detrás de «Pedir presupuesto». */
    about: string;
    items: Record<ServiceId, { name: string; text: string }>;
  };
  process: { title: string; steps: { title: string; text: string }[] };
  gallery: { sampleTitle: string; sampleNote: string; title: string };
  form: {
    title: string;
    intro: string;
    whatsappBefore: string;
    whatsappLink: string;
    whatsappAfter: string;
    optional: string;
    name: string;
    phone: string;
    email: string;
    town: string;
    services: string;
    message: string;
    privacyBefore: string;
    privacyLink: string;
    submit: string;
    sending: string;
    dataNote: string;
    failure: string;
    failureLink: string;
    failureAfter: string;
    successTitle: string;
    success: string;
    errors: Record<ErrorCode, string>;
  };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; text: string; person: string; phone: string; email: string };
  quick: { label: string; call: string };
  /** Mensaje ya escrito al abrir WhatsApp. */
  whatsappMessage: string;
}

export const es: Dictionary = {
  meta: {
    title: 'Reformas integrales en Castellón | Confort Reformas',
    description:
      'Empresa de reformas integrales en Castellón: cocinas, baños y viviendas. Fontanería, electricidad, albañilería, alicatado, carpintería y pintura. Pide presupuesto por WhatsApp o teléfono.',
  },
  nav: {
    skip: 'Saltar al contenido',
    sections: 'Secciones',
    footer: 'Pie de página',
    services: 'Servicios',
    process: 'Cómo trabajamos',
    gallery: 'Galería',
    contact: 'Contacto',
    quote: 'Presupuesto',
    askQuote: 'Pedir presupuesto',
    language: 'Idioma',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
  },
  hero: {
    title: 'Reformas integrales en Castellón',
    lead: 'Nuestro equipo reúne todos los oficios que necesita tu cocina, tu baño o tu vivienda completa. Planificamos la obra, la coordinamos y te la entregamos terminada.',
    whatsapp: 'Escribir por WhatsApp',
    callback: '¿Prefieres que te llamemos?',
    callbackLink: 'Rellena el formulario',
  },
  services: {
    title: 'Un equipo para cada parte de tu reforma',
    intro: 'Contrata un servicio concreto o déjanos la obra completa.',
    about: 'de',
    items: {
      fontaneria: {
        name: 'Fontanería',
        text: 'Tuberías, grifería, sanitarios y desagües, tanto en una reforma completa como en un cambio puntual.',
      },
      electricidad: {
        name: 'Electricidad',
        text: 'Puntos de luz, enchufes, cableado e iluminación, pensados para cómo usas cada habitación.',
      },
      albanileria: {
        name: 'Albañilería',
        text: 'Tabiques, suelos, enlucidos y cambios de distribución para aprovechar mejor el espacio.',
      },
      alicatado: {
        name: 'Alicatado',
        text: 'Azulejo y pavimento en baños, cocinas y terrazas, con las juntas y los cortes bien rematados.',
      },
      carpinteria: {
        name: 'Carpintería',
        text: 'Puertas, armarios, rodapiés y muebles ajustados a la medida de tu casa.',
      },
      pintura: { name: 'Pintura', text: 'Paredes y techos, con la superficie preparada antes de dar color.' },
    },
  },
  process: {
    title: 'Cómo trabajamos',
    steps: [
      {
        title: 'Nos cuentas la idea',
        text: 'Por WhatsApp, por teléfono o con el formulario. Si tienes fotos o medidas, ayudan mucho.',
      },
      { title: 'Vemos el espacio', text: 'Quedamos para verlo, tomar medidas y hablar de materiales y acabados.' },
      {
        title: 'Recibes el presupuesto',
        text: 'Por escrito y por partidas, para que sepas qué incluye antes de decidir.',
      },
      {
        title: 'Hacemos la obra',
        text: 'Nuestro equipo ejecuta y coordina todos los trabajos, y revisa contigo el resultado antes de darlo por terminado.',
      },
    ],
  },
  gallery: {
    sampleTitle: 'Ideas para tu reforma',
    sampleNote: 'Imágenes de ejemplo. Pronto verás aquí fotos de nuestras obras.',
    title: 'Trabajos realizados',
  },
  form: {
    title: 'Pide tu presupuesto',
    intro: 'Cuéntanos qué quieres reformar y nuestro equipo te llamará para estudiarlo contigo.',
    whatsappBefore: 'Si lo tienes más a mano,',
    whatsappLink: 'mándanos un WhatsApp',
    whatsappAfter: 'con fotos del espacio.',
    optional: 'opcional',
    name: 'Nombre',
    phone: 'Teléfono',
    email: 'Correo',
    town: 'Población',
    services: '¿Qué necesitas?',
    message: 'Cuéntanos tu reforma',
    privacyBefore: 'He leído y acepto la',
    privacyLink: 'política de privacidad',
    submit: 'Enviar solicitud',
    sending: 'Enviando…',
    dataNote: 'Confort Reformas usará tus datos solo para contestarte. Puedes pedir que los borre en',
    failure: 'No se ha podido enviar.',
    failureLink: 'Mándalo por WhatsApp',
    failureAfter: 'el mensaje ya va escrito con tus datos.',
    successTitle: 'Solicitud enviada',
    success: 'Nuestro equipo te llamará al teléfono que nos has dado. Si te corre prisa, llama al',
    errors: {
      name: 'Escribe tu nombre.',
      phoneMissing: 'Escribe un teléfono para poder llamarte.',
      phone: 'Revisa el teléfono: debe tener 9 cifras, o el prefijo de tu país si no es español.',
      email: 'Revisa el correo: debe ser como nombre@ejemplo.com.',
      message: 'Cuéntanos en una frase qué quieres reformar.',
      privacy: 'Marca la casilla para que podamos usar tus datos y contestarte.',
    },
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Hacéis reformas completas o también trabajos pequeños?',
        answer:
          'Las dos cosas. Puedes pedir una vivienda, un baño o una cocina enteros, o un solo oficio, como pintar o cambiar una instalación.',
      },
      {
        question: '¿En qué zona trabajáis?',
        answer: 'En Castellón. Dinos en qué población está la vivienda y te confirmamos si llegamos.',
      },
      {
        question: '¿Qué necesitáis para darme un presupuesto?',
        answer:
          'Saber qué quieres cambiar y ver el espacio. Unas fotos y las medidas aproximadas por WhatsApp sirven para empezar.',
      },
      {
        question: '¿Cuánto dura una reforma?',
        answer:
          'Depende del tamaño de la obra y de los materiales que elijas. El plazo se habla contigo junto con el presupuesto.',
      },
    ],
  },
  contact: {
    title: 'Habla con nuestro equipo',
    text: 'Confort Reformas, reformas integrales en Castellón.',
    person: 'Persona de contacto:',
    phone: 'Teléfono',
    email: 'Correo',
  },
  quick: { label: 'Contacto rápido', call: 'Llamar' },
  whatsappMessage: 'Hola, he visto la web de Confort Reformas y quería pedir presupuesto para una reforma.',
};
