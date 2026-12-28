import { withBase } from '@shared/config/routes';
import type { APIRoute } from 'astro';

/** Roboty nic neomezuje. Rozpracovaný web skrývá značka noindex, tu musí mít možnost přečíst. */
export const GET: APIRoute = ({ site }) =>
  new Response(['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL(withBase('/sitemap-index.xml'), site)}`, ''].join('\n'));
