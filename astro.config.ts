import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env['NODE_ENV'] ?? 'production', process.cwd(), '');
const vercel = env['VERCEL_PROJECT_PRODUCTION_URL'];

// PUBLIC_SITE_URL manda. Na Vercel, sem ela, usa o domínio de produção do projeto.
const site = env['PUBLIC_SITE_URL'] || (vercel ? `https://${vercel}` : undefined);

export default defineConfig({
  // Saída 100% estática: a pasta dist/ roda em qualquer hospedagem.
  output: 'static',
  ...(site ? { site, integrations: [sitemap()] } : {}),
});
