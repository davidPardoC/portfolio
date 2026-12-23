export const consultingPath = '/consultoria/';

export const contactEmail = 'pardodavid10@gmail.com';

/** Work WhatsApp in international format, digits only (e.g. "5939XXXXXXXX"). While empty, the page offers email instead. */
export const whatsappNumber: string = '593995710255';

const message = 'Hola David, quiero digitalizar un proceso de mi negocio.';

export const contactAction = whatsappNumber
  ? { label: 'Escríbeme por WhatsApp', href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` }
  : {
      label: 'Cuéntame tu caso',
      href: `mailto:${contactEmail}?subject=${encodeURIComponent('Digitalizar mi negocio')}&body=${encodeURIComponent(message)}`,
    };

export const services = [
  {
    title: 'Pedidos, cobros y facturación',
    audience: 'Restaurantes, delivery, comercios y negocios de servicios',
    description:
      'Ordeno el recorrido completo, desde que el cliente compra hasta que cobras y facturas, y conecto las herramientas que hoy usas por separado.',
    examples: ['Pagos en línea', 'Cobros por WhatsApp', 'Facturación electrónica SRI', 'Fidelización de clientes'],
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

interface Case {
  name: string;
  url: string;
  headline: string;
  description: string;
  result?: string;
  /** Set when the case has its own page at /casos/<slug>/. */
  page?: {
    slug: string;
    title: string;
    metaDescription: string;
    intro: string;
    sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  };
}

export const cases: Case[] = [
  {
    name: 'Propi',
    url: 'https://propi.suitsoftware.com',
    headline: 'Administrar un condominio sin planillas',
    description:
      'Software para administrar condominios en Ecuador. Reúne en un solo lugar los cobros por WhatsApp, la facturación electrónica con el SRI y los reportes que el consejo del edificio necesita revisar.',
    page: {
      slug: 'propi',
      title: 'Cómo digitalizar la administración de un condominio en Ecuador',
      metaDescription:
        'Caso Propi: cómo pasar de planillas y comprobantes sueltos a cobros por WhatsApp, facturación electrónica con el SRI y reportes claros para el consejo.',
      intro:
        'Propi es un software ecuatoriano para administrar condominios y edificios. Centraliza los cobros, la facturación electrónica con el SRI y los reportes, para que la administración trabaje más rápido y el consejo vea las cuentas con claridad.',
      sections: [
        {
          heading: 'El problema: planillas, chats y comprobantes sueltos',
          paragraphs: [
            'Administrar un edificio suele repartirse entre hojas de cálculo, conversaciones de WhatsApp y comprobantes de pago que alguien tiene que perseguir. Cada cierre de mes exige reunir todo a mano, y el consejo depende de ese trabajo para saber cómo están las cuentas.',
          ],
        },
        {
          heading: 'La solución: un solo lugar para cobrar, facturar y rendir cuentas',
          paragraphs: ['Propi conecta las tareas que antes estaban separadas:'],
          points: [
            'Los residentes reportan sus pagos por WhatsApp y la administración los concilia.',
            'La facturación electrónica con el SRI se genera con el IVA que corresponde a cada unidad, residencial o comercial.',
            'El consejo revisa la recaudación, la mora, los ingresos y los egresos sin pedir informes.',
            'Los residentes consultan su saldo, sus facturas y sus documentos desde el teléfono.',
            'El dinero llega directo a la cuenta del edificio, sin pasar por Propi.',
          ],
        },
        {
          heading: 'Qué puede aprender tu negocio de este caso',
          paragraphs: [
            'El mismo patrón aparece en muchos negocios: el cliente paga por un canal, alguien lo anota en otro y la factura sale de un tercero. Digitalizar no significa cambiar todo de golpe. Significa conectar esos pasos y empezar por el que más tiempo consume.',
            'También importa respetar las costumbres de la gente. Si tus clientes ya escriben por WhatsApp, conviene que el sistema trabaje ahí en lugar de obligarlos a instalar algo nuevo.',
          ],
        },
      ],
    },
  },
  {
    name: 'UPoints',
    url: 'https://upoints.ec',
    headline: 'Clientes que vuelven, sin tarjetas de cartón',
    description:
      'Cofundé esta plataforma de fidelización para negocios en Ecuador. Los clientes acumulan puntos con un código QR y guardan su tarjeta en el celular, y la IA ayuda a recuperar por WhatsApp a quienes dejaron de comprar.',
    result: '40% más rendimiento en la plataforma',
  },
  {
    name: 'Wellnet',
    url: 'https://wellnetapp.com',
    headline: 'Un bot interno que quita trabajo al equipo',
    description:
      'En esta membresía de bienestar con aliados en todo Ecuador implementé la pasarela de pago y escalé las operaciones de desarrollo. También creé un bot interno que crea tareas, prepara resúmenes y propone cambios de código.',
    result: '9 veces más productividad en desarrollo',
  },
];

export const casePath = (slug: string) => `/casos/${slug}/`;

export const casePages = cases.flatMap((item) => (item.page ? [{ item, page: item.page }] : []));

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
