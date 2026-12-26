import type { APIRoute } from 'astro';
import { casePages, casePath, consultingPath } from '../data/consulting';
import { getGuides, getServices, guidePath, guidesPath, servicePath } from '../data/content';

export const GET: APIRoute = async ({ site }) => {
  const services = await getServices();
  const guides = await getGuides();
  // Add new public pages here. Services and guides are picked up from src/content.
  const pages: { path: string; updated?: Date }[] = [
    { path: '/' },
    { path: consultingPath },
    ...services.map((entry) => ({ path: servicePath(entry.id), updated: entry.data.updated })),
    ...casePages.map(({ page }) => ({ path: casePath(page.slug) })),
    { path: guidesPath },
    ...guides.map((entry) => ({ path: guidePath(entry.id), updated: entry.data.updated })),
    { path: '/sobre-mi/' },
    { path: '/links/' },
  ];
  const urls = pages
    .map(({ path, updated }) => {
      const lastmod = updated ? `<lastmod>${updated.toISOString().slice(0, 10)}</lastmod>` : '';
      return `  <url><loc>${new URL(path, site)}</loc>${lastmod}</url>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
