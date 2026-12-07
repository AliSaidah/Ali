import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';
import { business as realBusiness } from './src/business';
import { business as demoBusiness } from './src/business.demo';
import { jsonLd, faqLd, llmsTxt } from './src/seo';
import { faq } from './src/faq';

const description =
  'Clínica de estética facial e corporal em São José do Rio Preto (Alto Rio Preto). Drenagem linfática, limpeza de pele, Day Spa, reflexologia podal, Projeto Pele de Porcelana e harmonização com Tânia Brito, a Dra. da Beleza.';

// Injeta JSON-LD e gera llms.txt a partir dos dados da clínica.
function seo(demo: boolean): Plugin {
  return {
    name: 'clinica-seo',
    transformIndexHtml(html) {
      const business = demo ? demoBusiness : realBusiness;
      const ld = [jsonLd(description), faqLd(faq)];
      const desc = demo ? 'Demonstração de site para clínica de estética (dados fictícios).' : description;
      return html
        .replaceAll('%DESC%', desc)
        .replaceAll('%TITLE%', `${business.name} · ${business.nickname} | Estética facial e corporal em ${business.city}`)
        .replace('</head>', demo ? '</head>' : `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
    },
    generateBundle() {
      if (demo) return;
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(description, faq) });
    },
  };
}

export default defineConfig(({ mode }) => {
  const demo = mode === 'demo';
  return {
    plugins: [react(), seo(demo), ...(demo ? [viteSingleFile()] : [])],
    resolve: demo
      ? {
          alias: [
            { find: /^(?:\.\.?\/)+business$/, replacement: path.resolve(__dirname, 'src/business.demo.ts') },
            { find: /^(?:\.\.?\/)+photos$/, replacement: path.resolve(__dirname, 'src/photos.demo.ts') },
          ],
        }
      : undefined,
    build: demo ? { outDir: 'dist-demo', assetsInlineLimit: 100_000_000 } : undefined,
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  };
});
