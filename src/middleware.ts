import { bindSingleLetterWords } from '@shared/utils/typography';
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  return new Response(bindSingleLetterWords(await response.text()), response);
});
