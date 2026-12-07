import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// No demo, o <head> não pode levar nome, endereço nem telefone reais.
const demoHead: Plugin = {
  name: 'demo-head',
  transformIndexHtml(html) {
    return html
      .replace(/<title>[\s\S]*?<\/title>/, '<title>Clínica Estética Aurora · demonstração</title>\n    <meta name="claude:search" content="Demonstração de site de uma clínica de estética fictícia focada em contorno corporal. Página única em rosé, preto e dourado, com abertura em que o monograma se escreve, linha dourada que desenha um contorno no topo, protocolos em etapas, tratamentos, perguntas frequentes e contato. Modelo de site premium para clínica." />')
      .replace(/<meta (name="description"|property="og:[^"]+") content="[^"]*" \/>\s*/g, '')
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/, '')
      .replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '')
      .replace(/<link rel="icon"[^>]*>\s*/, '');
  },
};

// `--mode demo`: arquivo único com dados fictícios (para o link de demonstração).
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'demo' ? [demoHead, viteSingleFile()] : [])],
  build: mode === 'demo' ? { outDir: 'dist-demo', assetsInlineLimit: 100_000_000 } : {},
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
