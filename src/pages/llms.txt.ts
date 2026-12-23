import type { APIRoute } from 'astro';
import { companies, companyPeriod } from '../data/experience';
import { bookingAction, cases, casePath, consultingPath, services } from '../data/consulting';
import { stackCategories } from '../data/stack';

// Built from the same data as the page, so the two cannot drift apart.
const experience = companies
  .map((company) => {
    const facts = [companyPeriod(company), company.type, company.location].filter(Boolean).join(', ');
    const roles = company.roles
      .map((role) => `- **${role.title}** (${role.period}): ${role.description} Focus: ${role.tags.join(', ')}.`)
      .join('\n');
    return [`### ${company.name}`, facts, company.summary, roles].filter(Boolean).join('\n\n');
  })
  .join('\n\n');

const stack = stackCategories
  .map((category) => `- **${category.title}**: ${category.items.map((item) => item.name).join(', ')}`)
  .join('\n');

const consulting = services
  .map((service) => `- **${service.title}** (${service.audience}): ${service.description}`)
  .join('\n');

const caseStudies = cases
  .map((item) => `- [${item.name}](${item.url}): ${item.description}${item.page ? ` Caso completo: https://www.davidpardo.dev${casePath(item.page.slug)}` : ''}`)
  .join('\n');

const current = companies[0];
const previous = companies
  .slice(1)
  .filter((company) => company.employer)
  .map((company) => company.name)
  .join(', ');

const body = `# David Pardo

> Senior Software Engineer and Tech Lead based in Cuenca, Ecuador, with 6+ years of experience building scalable systems. Currently ${current.roles[0].title} at ${current.name}. Previously at ${previous}.

- Location: Cuenca, Azuay, Ecuador
- Languages: Spanish (native), English (full professional)
- Education: Engineer's degree in Information Technology, Universidad Técnica Particular de Loja (2018 — 2023)

## Experience

${experience}

## Technical skills

${stack}

## Consulting (in Spanish)

David helps business owners digitize their processes, integrate AI and scale products. Details: https://www.davidpardo.dev${consultingPath}

${consulting}

### Casos

${caseStudies}

## Links

- [Portfolio](https://www.davidpardo.dev/): Experience, stack and projects
- [LinkedIn](https://www.linkedin.com/in/david-pardo-996999153/): Professional profile
- [GitHub](https://github.com/davidPardoC): Source code
- [Agendar una llamada de 30 minutos](${bookingAction.href}): Consultoría
- [Email](mailto:pardodavid10@gmail.com): Contact
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
