import type { APIRoute } from 'astro';
import { companies, companyPeriod } from '../data/experience';
import { bookingAction, cases, casePath, consultingPath } from '../data/consulting';
import { getGuides, getServices, guidePath, servicePath } from '../data/content';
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

const caseStudies = (site: URL) => cases
  .map((item) => `- [${item.name}](${item.url}): ${item.description}${item.page ? ` Caso completo: ${new URL(casePath(item.page.slug), site)}` : ''}`)
  .join('\n');

const current = companies[0];
const previous = companies
  .slice(1)
  .filter((company) => company.employer)
  .map((company) => company.name)
  .join(', ');

const body = (site: URL, services: string, guides: string) => `# David Pardo

> Senior Software Engineer, Fractional CTO and Technical Advisor based in Cuenca, Ecuador, with 6+ years of experience. Helps founders and business owners in Ecuador build products from scratch and scale them with technology and AI. Currently ${current.roles[0].title} at ${current.name}. Previously at ${previous}.

- Location: Cuenca, Azuay, Ecuador. Works remotely.
- Languages: Spanish (native), English (full professional)
- Education: Engineer's degree in Information Technology, Universidad Técnica Particular de Loja (2018 — 2023)

## Servicios de consultoría

David ayuda a startups, pymes y dueños de negocio en Ecuador a crear productos desde cero, escalarlos y automatizar procesos con inteligencia artificial. Resumen: ${new URL(consultingPath, site)}

${services}

## Casos

${caseStudies(site)}

## Guías

${guides}

## Experience

${experience}

## Technical skills

${stack}

## Links

- [Profile in English](${site}): Experience, stack and projects
- [Sobre David Pardo](${new URL('/sobre-mi/', site)}): Perfil en español
- [LinkedIn](https://www.linkedin.com/in/david-pardo-996999153/): Professional profile
- [GitHub](https://github.com/davidPardoC): Source code
- [Agendar una llamada de 30 minutos](${bookingAction.href}): Consultoría
- [Email](mailto:pardodavid10@gmail.com): Contact
`;

export const GET: APIRoute = async ({ site }) => {
  const services = (await getServices())
    .map((entry) => `- [${entry.data.label}](${new URL(servicePath(entry.id), site)}): ${entry.data.intro}`)
    .join('\n');
  const guides = (await getGuides())
    .map((entry) => `- [${entry.data.title}](${new URL(guidePath(entry.id), site)}): ${entry.data.intro}`)
    .join('\n');
  return new Response(body(site!, services, guides), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
