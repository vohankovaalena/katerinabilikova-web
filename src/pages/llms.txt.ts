/** Stručný textový přehled webu pro chatboty (https://llmstxt.org), skládá se z textů webu. */
import { faq } from '@features/companies/data';
import { getServices } from '@features/services/data';
import { getRoutes, serviceHref } from '@shared/config/routes';
import { contact, site as webSite, siteTexts } from '@shared/config/site';
import { isComplete } from '@shared/seo/structured-data';
import type { APIRoute } from 'astro';
import { texts } from './_texts';

const routes = getRoutes('cs');
const { tagline, serviceArea } = siteTexts.cs;

export const GET: APIRoute = ({ site }) => {
  const link = (label: string, href: string, note: string): string => `- [${label}](${new URL(href, site)}): ${note}`;
  const page = (name: 'individuals' | 'about' | 'testimonials' | 'contact'): string =>
    link(texts[name].cs.title, routes[name], texts[name].cs.description);

  const lines = [
    `# ${webSite.name} – ${tagline}`,
    '',
    `> ${texts.home.cs.description}`,
    '',
    `- Kde působí: ${serviceArea}`,
    '- Jazyky: čeština, angličtina',
    contact.phone && `- Telefon: ${contact.phone}`,
    contact.email && `- E-mail: ${contact.email}`,
    contact.companyId && `- IČO: ${contact.companyId}`,
    '',
    '## Služby pro firmy',
    '',
    link(texts.companies.cs.title, routes.companies, texts.companies.cs.description),
    ...getServices('cs').map(({ slug, name, teaser }) => link(name, serviceHref(slug, 'cs'), teaser)),
    '',
    '## Další stránky',
    '',
    page('individuals'),
    page('about'),
    page('testimonials'),
    page('contact'),
    link('English version', getRoutes('en').home, texts.home.en.description),
    '',
    '## Časté otázky',
    ...faq.cs.filter(({ answer }) => isComplete(answer)).flatMap(({ question, answer }) => ['', `### ${question}`, '', answer]),
    '',
  ];

  return new Response(lines.filter((line) => line !== undefined).join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
