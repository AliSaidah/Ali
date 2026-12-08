import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { business } from './src/business';
import { jsonLd, faqLd, llmsTxt } from './src/seo';
import { faq } from './src/faq';

const description =
  'Clínica de estética facial e corporal em São José do Rio Preto (Alto Rio Preto). Drenagem linfática, limpeza de pele, Day Spa, reflexologia podal, Projeto Pele de Porcelana e harmonização com Tânia Brito, a Dra. da Beleza.';

// Injeta JSON-LD e gera llms.txt a partir dos dados da clínica.
function seo(): Plugin {
  return {
    name: 'clinica-seo',
    transformIndexHtml(html) {
      const ld = [jsonLd(description), faqLd(faq)];
      return html
        .replaceAll('%DESC%', description)
        .replaceAll('%TITLE%', `${business.name} · ${business.nickname} | Estética facial e corporal em ${business.city}`)
        .replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(description, faq) });
    },
  };
}

// `vite build --mode html`: arquivo único (dist-html/index.html) para o usuário ver a prévia.
export default defineConfig(({ mode }) => {
  const single = mode === 'html';
  return {
    plugins: [react(), seo(), ...(single ? [viteSingleFile()] : [])],
    build: single ? { outDir: 'dist-html', assetsInlineLimit: 100_000_000 } : undefined,
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  };
});
