import type { Dictionary } from './es.ts';

export const en: Dictionary = {
  meta: {
    title: 'Home renovations in Castellón, Spain | Confort Reformas',
    description:
      'Renovation company in Castellón, Spain: kitchens, bathrooms and whole homes. Plumbing, electrics, building work, tiling, carpentry and painting. Ask for a quote by WhatsApp or phone.',
  },
  nav: {
    skip: 'Skip to content',
    sections: 'Sections',
    footer: 'Footer',
    services: 'Services',
    process: 'How we work',
    gallery: 'Gallery',
    contact: 'Contact',
    quote: 'Quote',
    askQuote: 'Get a quote',
    language: 'Language',
    legal: 'Legal notice (Spanish)',
    privacy: 'Privacy (Spanish)',
  },
  hero: {
    title: 'Home renovations in Castellón',
    lead: 'Our team covers every trade your kitchen, bathroom or whole home needs. We plan the work, coordinate it and hand it over finished.',
    whatsapp: 'Message us on WhatsApp',
    callback: 'Would you rather we called you?',
    callbackLink: 'Fill in the form',
  },
  services: {
    title: 'A team for every part of your renovation',
    intro: 'Hire us for a single service or leave the whole project to us.',
    about: 'for',
    items: {
      fontaneria: {
        name: 'Plumbing',
        text: 'Pipes, taps, bathroom fittings and drains, as part of a full renovation or as a one-off job.',
      },
      electricidad: {
        name: 'Electrics',
        text: 'Light points, sockets, wiring and lighting, planned around how you use each room.',
      },
      albanileria: {
        name: 'Building work',
        text: 'Partition walls, floors, plastering and layout changes that make better use of your space.',
      },
      alicatado: {
        name: 'Tiling',
        text: 'Wall and floor tiles for bathrooms, kitchens and terraces, with neat joints and clean cuts.',
      },
      carpinteria: { name: 'Carpentry', text: 'Doors, wardrobes, skirting boards and furniture made to fit your home.' },
      pintura: { name: 'Painting', text: 'Walls and ceilings, with the surface properly prepared before any colour goes on.' },
    },
  },
  process: {
    title: 'How we work',
    steps: [
      {
        title: 'You tell us your idea',
        text: 'By WhatsApp, by phone or with the form. Photos and measurements are a great help if you have them.',
      },
      { title: 'We see the space', text: 'We arrange a visit to look at it, measure up and talk about materials and finishes.' },
      { title: 'You get a quote', text: 'In writing and itemised, so you know what it includes before you decide.' },
      {
        title: 'We do the work',
        text: 'Our team carries out and coordinates every job, and goes over the result with you before calling it finished.',
      },
    ],
  },
  gallery: {
    sampleTitle: 'Ideas for your renovation',
    sampleNote: 'Example images. Photos of our own projects are coming soon.',
    title: 'Our work',
  },
  form: {
    title: 'Ask for your quote',
    intro: 'Tell us what you would like to renovate and our team will call you to go through it.',
    whatsappBefore: 'If it is easier for you,',
    whatsappLink: 'send us a WhatsApp message',
    whatsappAfter: 'with photos of the space.',
    optional: 'optional',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    town: 'Town',
    services: 'What do you need?',
    message: 'Tell us about your renovation',
    privacyBefore: 'I have read and accept the',
    privacyLink: 'privacy policy (in Spanish)',
    submit: 'Send request',
    sending: 'Sending…',
    dataNote: 'Confort Reformas will only use your details to reply to you. You can ask us to delete them at',
    failure: 'Your request could not be sent.',
    failureLink: 'Send it by WhatsApp',
    failureAfter: 'the message is already written with your details.',
    successTitle: 'Request sent',
    success: 'Our team will call you on the number you gave us. If it is urgent, call',
    errors: {
      name: 'Enter your name.',
      phoneMissing: 'Enter a phone number so we can call you.',
      phone: 'Check the phone number. If it is not Spanish, start with the country code, such as +44.',
      email: 'Check the email address. It should look like name@example.com.',
      message: 'Tell us in a sentence what you want to renovate.',
      privacy: 'Tick the box so we can use your details to reply to you.',
    },
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'Do you only do full renovations, or small jobs too?',
        answer:
          'Both. You can ask for a whole home, bathroom or kitchen, or for a single trade, such as painting or replacing an installation.',
      },
      {
        question: 'What area do you cover?',
        answer: 'Castellón. Tell us which town the property is in and we will confirm whether we can reach you.',
      },
      {
        question: 'What do you need to give me a quote?',
        answer:
          'To know what you want to change and to see the space. A few photos and rough measurements by WhatsApp are enough to start.',
      },
      {
        question: 'How long does a renovation take?',
        answer:
          'It depends on the size of the job and the materials you choose. We go over the timing with you along with the quote.',
      },
    ],
  },
  contact: {
    title: 'Talk to our team',
    text: 'Confort Reformas, home renovations in Castellón.',
    person: 'Contact person:',
    phone: 'Phone',
    email: 'Email',
  },
  quick: { label: 'Quick contact', call: 'Call' },
  whatsappMessage: 'Hello, I have seen the Confort Reformas website and would like a quote for a renovation.',
};
