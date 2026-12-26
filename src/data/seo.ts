/** Points at the Person described in full on the home page and in /sobre-mi/. */
export const personRef = (site: URL) => ({
  '@type': 'Person',
  '@id': `${site.href}#person`,
  name: 'David Pardo',
  url: site.href,
});

export const faqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  inLanguage: 'es',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (site: URL, crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: new URL(crumb.path, site).href,
  })),
});

/** Header links for the Spanish pages. */
export const spanishNav = [
  { label: 'Servicios', href: '/consultoria/#servicios' },
  { label: 'Casos', href: '/consultoria/#casos' },
  { label: 'Guías', href: '/guias/' },
  { label: 'Sobre mí', href: '/sobre-mi/' },
];
