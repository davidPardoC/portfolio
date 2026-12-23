import { companies, type Role } from './experience';
import { stackCategories } from './stack';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Aug 2026" -> "2026-08"; "Present" -> undefined. */
const toIsoMonth = (date: string) => {
  if (date === 'Present') return undefined;
  const [month, year] = date.split(' ');
  const index = MONTHS.indexOf(month);
  if (index < 0 || !/^\d{4}$/.test(year ?? '')) throw new Error(`Unrecognized date: "${date}"`);
  return `${year}-${String(index + 1).padStart(2, '0')}`;
};

const toDates = (role: Role) => {
  const [start, end] = role.period.split(' — ');
  return { startDate: toIsoMonth(start), endDate: toIsoMonth(end) };
};

/** schema.org description of David, built from the same data as the page. */
export const personJsonLd = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.href,
  mainEntity: {
    '@type': 'Person',
    '@id': `${site.href}#person`,
    name: 'David Pardo',
    url: site.href,
    image: new URL('/david-pardo.jpg', site).href,
    jobTitle: companies[0].roles[0].title,
    description:
      'Senior Software Engineer and Tech Lead. Building scalable systems and leading technical teams.',
    homeLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cuenca',
        addressRegion: 'Azuay',
        addressCountry: 'EC',
      },
    },
    sameAs: [
      'https://www.linkedin.com/in/david-pardo-996999153/',
      'https://github.com/davidPardoC',
      'https://www.instagram.com/davidcodes1',
      'https://www.tiktok.com/@david_ernesto99',
    ],
    knowsLanguage: ['es', 'en'],
    knowsAbout: stackCategories.flatMap((category) => category.items.map((item) => item.name)),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad Técnica Particular de Loja',
    },
    // Dated roles, so past employers are not read as current ones.
    worksFor: companies
      .filter((company) => company.employer)
      .flatMap((company) =>
        company.roles.map((role) => ({
          '@type': 'OrganizationRole',
          roleName: role.title,
          ...toDates(role),
          worksFor: { '@type': 'Organization', name: company.name },
        })),
      ),
  },
});
