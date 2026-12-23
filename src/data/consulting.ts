export const consultingPath = '/consultoria/';

export const contactEmail = 'pardodavid10@gmail.com';

/** Work WhatsApp in international format, digits only (e.g. "5939XXXXXXXX"). While empty, the page offers email instead. */
export const whatsappNumber: string = '';

const message = 'Hola David, quiero digitalizar un proceso de mi negocio.';

export const contactAction = whatsappNumber
  ? { label: 'Escríbeme por WhatsApp', href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` }
  : {
      label: 'Cuéntame tu caso',
      href: `mailto:${contactEmail}?subject=${encodeURIComponent('Digitalizar mi negocio')}&body=${encodeURIComponent(message)}`,
    };

export const services = [
  {
    title: 'Pedidos y delivery',
    audience: 'Restaurantes, comercios y negocios de comida',
    description:
      'Ordeno el recorrido de tus pedidos, desde que el cliente compra hasta que cobras, y conecto las herramientas que hoy usas por separado.',
    examples: ['Pedidos en un solo lugar', 'Pagos en línea', 'Fidelización de clientes'],
  },
  {
    title: 'Inteligencia artificial en tus procesos',
    audience: 'Equipos que repiten las mismas tareas cada día',
    description:
      'Encuentro las tareas que la IA puede hacer bien y la integro en las herramientas que tu equipo ya usa, con una persona al mando de las decisiones importantes.',
    examples: ['Asistentes internos', 'Resúmenes y reportes automáticos', 'Creación y seguimiento de tareas'],
  },
  {
    title: 'De MVP a producto que escala',
    audience: 'Fundadores con un producto que empieza a crecer',
    description:
      'Reviso tu arquitectura, detecto lo que se va a romper primero y te ayudo a construir una base que aguante más clientes sin rehacerlo todo.',
    examples: ['Revisión de arquitectura', 'Rendimiento y estabilidad', 'Guía técnica para tu equipo'],
  },
];

export const cases = [
  {
    name: 'UPoints',
    url: 'https://upoints.ec',
    headline: 'Programas de fidelización sin tarjetas de cartón',
    description:
      'Cofundé UPoints, una plataforma para digitalizar programas de fidelización. Lideré la estrategia técnica y el desarrollo, desde la arquitectura hasta la salida al mercado.',
    result: '40% más rendimiento en la plataforma',
  },
  {
    name: 'Wellnet',
    url: 'https://wellnetapp.com',
    headline: 'Un bot interno que quita trabajo al equipo',
    description:
      'Escalé las operaciones de desarrollo, implementé la pasarela de pago y creé un bot interno que crea tareas, prepara resúmenes e incluso propone cambios de código para que el equipo los revise.',
    result: '9 veces más productividad en desarrollo',
  },
];

export const steps = [
  {
    title: 'Diagnóstico',
    description: 'Revisamos cómo trabajas hoy. Recibes un mapa de tus procesos, qué conviene resolver primero y cuánto costaría.',
  },
  {
    title: 'Implementación',
    description: 'Empezamos por el proceso que más tiempo o dinero te cuesta y lo ponemos a funcionar con tu equipo.',
  },
  {
    title: 'Acompañamiento',
    description: 'Mido contigo si funciona, corrijo lo necesario y seguimos con el siguiente proceso si tiene sentido.',
  },
];

export const faqs = [
  {
    question: '¿Cuánto cuesta digitalizar un proceso?',
    answer:
      'Depende del proceso y de las herramientas que ya tengas. Por eso empezamos con un diagnóstico: al terminar tienes una propuesta con alcance y precio antes de decidir si seguimos.',
  },
  {
    question: '¿Tengo que cambiar los sistemas que ya uso?',
    answer:
      'No necesariamente. Primero veo si lo que tienes se puede conectar o mejorar. Solo recomiendo reemplazar algo cuando mantenerlo te cuesta más.',
  },
  {
    question: '¿La inteligencia artificial sirve para un negocio pequeño?',
    answer:
      'Sirve cuando hay tareas repetitivas, como responder lo mismo, pasar datos o preparar reportes. Si tu problema se resuelve con algo más simple, te lo digo.',
  },
  {
    question: '¿Necesito saber de tecnología?',
    answer: 'No. Tú conoces tu negocio y yo me encargo de la parte técnica, explicada en palabras claras.',
  },
  {
    question: '¿Trabajas solo con negocios de Cuenca?',
    answer: 'No. Vivo en Cuenca, Ecuador, y trabajo a distancia con negocios de otros lugares.',
  },
];

export const consultingJsonLd = (site: URL) => {
  const url = new URL(consultingPath, site).href;
  const person = { '@type': 'Person', '@id': `${site.href}#person`, name: 'David Pardo', url: site.href };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...services.map((service) => ({
        '@type': 'Service',
        name: service.title,
        description: service.description,
        audience: { '@type': 'BusinessAudience', audienceType: service.audience },
        provider: person,
        url,
      })),
      {
        '@type': 'FAQPage',
        url,
        inLanguage: 'es',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
};
