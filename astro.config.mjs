// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';

// Dirección pública final de la web (por ejemplo https://catalinaluna.com.ar).
// Se usa para el link canónico, la imagen al compartir y el sitemap.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = SITE_URL?.trim() || undefined;

if (!site && process.argv.includes('build')) {
  console.warn('\n[aviso] Falta SITE_URL: el sitemap sale vacío y la imagen al compartir no tiene dirección completa.\n');
}

export default defineConfig({
  site,
  integrations: [react()],
  vite: {
    // Expone al navegador las variables SUPABASE_* (la anon key es pública por diseño).
    envPrefix: ['PUBLIC_', 'SUPABASE_'],
  },
});
