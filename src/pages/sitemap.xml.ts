import type { APIRoute } from 'astro';

/** Páginas públicas que se ofrecen a los buscadores (el panel queda afuera). */
const PAGINAS = ['/', '/privacidad/'];

export const GET: APIRoute = ({ site }) => {
  // Sin SITE_URL no hay forma de armar direcciones completas: el sitemap sale vacío.
  const urls = site ? PAGINAS.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`) : [];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
