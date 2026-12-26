import { faqJsonLd, personRef } from './seo';

export const consultingPath = '/consultoria/';

export const contactEmail = 'pardodavid10@gmail.com';

/** Work WhatsApp in international format, digits only (e.g. "5939XXXXXXXX"). While empty, the page offers email instead. */
export const whatsappNumber: string = '593995710255';

const message = 'Hola David, vi tu página y quiero contarte sobre mi proyecto.';

export const contactAction = whatsappNumber
  ? { label: 'Escríbeme por WhatsApp', href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` }
  : {
      label: 'Cuéntame tu caso',
      href: `mailto:${contactEmail}?subject=${encodeURIComponent('Consulta sobre mi proyecto')}&body=${encodeURIComponent(message)}`,
    };

export const bookingAction = {
  label: 'Agenda una llamada',
  href: 'https://calendly.com/pardodavid10/30min',
};

export const services = [
  {
    title: 'Fractional CTO: dirección técnica a tiempo parcial',
    audience: 'Startups y empresas con un producto que necesita escalar',
    description:
      'Reviso tu arquitectura, detecto lo que se va a romper primero y guío a tu equipo para que entregue más y construya una base que aguante más clientes.',
    examples: ['Revisión de arquitectura', 'Productividad del equipo', 'Hoja de ruta técnica'],
    link: { label: 'Cómo trabajo como Fractional CTO', href: '/consultoria/fractional-cto/' },
  },
  {
    title: 'Technical Advisor: asesoría tecnológica',
    audience: 'Dueños de negocio y fundadores que van a tomar una decisión importante',
    description:
      'Te doy una segunda opinión independiente antes de contratar a un proveedor, comprar un sistema o invertir en inteligencia artificial.',
    examples: ['Revisión de cotizaciones', 'Auditoría de software', 'Estrategia de IA'],
    link: { label: 'Qué hace un Technical Advisor', href: '/consultoria/technical-advisor/' },
  },
  {
    title: 'Software a medida: crea tu producto desde cero',
    audience: 'Emprendedores con una idea y empresas con un proceso propio',
    description:
      'Convierto la idea en una primera versión que se puede usar y vender, y la hago crecer con lo que aprendemos de los clientes.',
    examples: ['MVP para startups', 'Aplicaciones web y móviles', 'Sistemas de gestión'],
    link: { label: 'Cómo creamos tu producto', href: '/consultoria/desarrollo-de-software-a-medida/' },
  },
  {
    title: 'Inteligencia artificial y automatización de procesos',
    audience: 'Equipos que repiten las mismas tareas cada día',
    description:
      'Encuentro las tareas que la IA puede hacer bien y la integro en las herramientas que tu equipo ya usa, con una persona al mando de las decisiones importantes.',
    examples: ['Agentes de IA', 'WhatsApp automatizado', 'Reportes automáticos'],
    link: { label: 'IA para tu empresa', href: '/consultoria/inteligencia-artificial-para-empresas/' },
  },
  {
    title: 'Pedidos, cobros y facturación',
    audience: 'Restaurantes, delivery, comercios y negocios de servicios',
    description:
      'Ordeno el recorrido completo, desde que el cliente compra hasta que cobras y facturas, y conecto las herramientas que hoy usas por separado.',
    examples: ['Pagos en línea', 'Cobros por WhatsApp', 'Facturación electrónica SRI', 'Fidelización de clientes'],
    link: { label: 'Cómo elegir un sistema para tu negocio', href: '/guias/sistema-para-mi-negocio/' },
  },
];

interface Case {
  name: string;
  url: string;
  headline: string;
  description: string;
  /** Set when the case has its own page at /casos/<slug>/. */
  page?: {
    slug: string;
    /** Id of the related service in src/content/servicios. */
    service: string;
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
      'Desarrollé toda la plataforma, un software para administrar condominios en Ecuador. Reúne en un solo lugar los cobros por WhatsApp, la facturación electrónica con el SRI y los reportes que el consejo del edificio necesita revisar.',
    page: {
      slug: 'propi',
      service: 'desarrollo-de-software-a-medida',
      title: 'Cómo digitalizar la administración de un condominio en Ecuador',
      metaDescription:
        'Caso Propi: cómo pasar de planillas y comprobantes sueltos a cobros por WhatsApp, facturación electrónica con el SRI y reportes claros para el consejo.',
      intro:
        'Propi es un software ecuatoriano para administrar condominios y edificios. Centraliza los cobros, la facturación electrónica con el SRI y los reportes, para que la administración trabaje más rápido y el consejo vea las cuentas con claridad. Desarrollé la plataforma completa.',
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
    headline: 'IA que recupera a los clientes que dejaron de venir',
    description:
      'Cofundé UPoints y desarrollé casi toda la plataforma de fidelización. Su Autopilot detecta qué clientes dejaron de comprar y prepara mensajes de WhatsApp personalizados para invitarlos a volver.',
    page: {
      slug: 'upoints',
      service: 'inteligencia-artificial-para-empresas',
      title: 'Cómo recuperar clientes que dejaron de comprar con IA y WhatsApp',
      metaDescription:
        'Caso UPoints: un programa de puntos digital con un Autopilot de IA que detecta a los clientes que dejaron de venir y les escribe por WhatsApp.',
      intro:
        'UPoints es una plataforma de fidelización para negocios en Ecuador. Su Autopilot usa inteligencia artificial para detectar a los clientes que dejaron de comprar y ayudar al negocio a traerlos de vuelta. La cofundé y desarrollé casi toda la plataforma.',
      sections: [
        {
          heading: 'El problema: los clientes se van sin avisar',
          paragraphs: [
            'Un cliente que deja de venir no suele decirlo. Con tarjetas de cartón, el negocio no sabe quién es, cuándo compró por última vez ni cómo contactarlo. Cuando se nota la caída en ventas, ya pasó mucho tiempo.',
          ],
        },
        {
          heading: 'La solución: un Autopilot que detecta la pausa y prepara el mensaje',
          paragraphs: ['El programa de puntos registra cada compra, y con esa información trabaja el Autopilot:'],
          points: [
            'Revisa la frecuencia de compra, la última visita y el saldo de puntos para detectar a quienes dejaron de venir.',
            'Prepara un mensaje según el historial del cliente y las recompensas que tiene disponibles.',
            'Contacta al cliente por WhatsApp o por su tarjeta digital en Apple Wallet y Google Wallet.',
            'El negocio decide las reglas: con qué frecuencia escribir, por qué canal y cuánto gastar.',
          ],
        },
        {
          heading: 'Fácil para el cliente y para la caja',
          paragraphs: [
            'La IA solo funciona si los datos llegan. Por eso el cliente acumula puntos escaneando un código QR, sin tener que descargar una aplicación, y el equipo de caja registra la compra en el momento.',
            'Para que la plataforma respondiera bien con muchos usuarios a la vez, mejoré en un 40% el rendimiento de su API.',
          ],
        },
        {
          heading: 'Qué puede aprender tu negocio de este caso',
          paragraphs: [
            'La inteligencia artificial rinde más cuando tiene una tarea concreta y datos propios. "Avísame qué clientes dejaron de venir y ayúdame a escribirles" es una tarea clara. "Usar IA" no lo es.',
          ],
        },
      ],
    },
  },
  {
    name: 'Wellnet',
    url: 'https://wellnetapp.com',
    headline: 'Un equipo de desarrollo 9 veces más productivo',
    description:
      'Como Fractional CTO, multipliqué por 9 la productividad del equipo de esta membresía de bienestar. Implementé la pasarela de pago y creé un bot interno que crea tareas, prepara resúmenes y propone cambios de código.',
    page: {
      slug: 'wellnet',
      service: 'fractional-cto',
      title: 'Cómo multiplicar por 9 la productividad de un equipo de desarrollo',
      metaDescription:
        'Caso Wellnet: como Fractional CTO multipliqué por 9 la productividad del equipo de desarrollo y creé un bot interno que le quita tareas.',
      intro:
        'Wellnet es una membresía de bienestar que da acceso a gimnasios, estudios y especialistas en todo Ecuador. Como Fractional CTO, es decir, director de tecnología a tiempo parcial, multipliqué por 9 la productividad de su equipo de desarrollo.',
      sections: [
        {
          heading: 'El reto: que el equipo avance más rápido',
          paragraphs: [
            'En un producto que crece, buena parte del día se va en tareas alrededor del trabajo: crear pendientes, pedir estados, resumir conversaciones y preparar cambios pequeños. Contratar más gente no siempre lo resuelve, porque también suma coordinación.',
          ],
        },
        {
          heading: 'Lo que hice',
          paragraphs: ['Trabajé en la forma de operar del equipo y en piezas clave del producto:'],
          points: [
            'Escalé las operaciones de desarrollo.',
            'Creé un bot interno que crea tareas, prepara resúmenes y abre propuestas de cambio en el código.',
            'Implementé la pasarela de pago.',
          ],
        },
        {
          heading: 'Cuándo te conviene un Fractional CTO',
          paragraphs: [
            'Es una buena opción si tu producto ya funciona, tu equipo necesita dirección técnica y todavía no se justifica un director de tecnología a tiempo completo. Tienes a alguien con experiencia para tomar decisiones, ordenar prioridades y acompañar al equipo, por una parte del tiempo y del costo.',
          ],
        },
      ],
    },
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
    question: '¿Qué diferencia hay entre un Fractional CTO y un Technical Advisor?',
    answer:
      'El Technical Advisor te aconseja en decisiones puntuales y tú las ejecutas. El Fractional CTO asume la dirección técnica a tiempo parcial y trabaja con tu equipo cada semana.',
  },
  {
    question: '¿Cuánto cuesta trabajar contigo?',
    answer:
      'Depende del alcance, del equipo y de las herramientas que ya tengas. Por eso empezamos con un diagnóstico: al terminar tienes una propuesta con alcance y precio antes de decidir si seguimos.',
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
    answer: 'No. Vivo en Cuenca, Ecuador, y trabajo a distancia con negocios de Quito, Guayaquil y otros lugares.',
  },
];

export const consultingJsonLd = (site: URL) => ({
  '@context': 'https://schema.org',
  '@graph': [
    ...services.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.description,
      audience: { '@type': 'BusinessAudience', audienceType: service.audience },
      provider: personRef(site),
      areaServed: { '@type': 'Country', name: 'Ecuador' },
      url: new URL(service.link.href.startsWith(consultingPath) ? service.link.href : consultingPath, site).href,
    })),
    faqJsonLd(faqs),
  ],
});
