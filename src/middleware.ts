import { defineMiddleware } from 'astro:middleware';
import { markExternalLinks } from './lib/external-links';

/**
 * Pages HTML : liens externes ouverts dans un nouvel onglet et annoncés comme tels
 * (règle et détails dans src/lib/external-links.ts). Site statique : s'exécute au build
 * pour chaque page, et à chaque requête en dev.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  return new Response(markExternalLinks(html), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
