import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:html` gera dist-html/index.html: um arquivo só, com fotos e fontes embutidas,
// para o usuário abrir a prévia sem servidor.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'html' ? [viteSingleFile()] : [])],
  build: mode === 'html' ? { outDir: 'dist-html', assetsInlineLimit: 100_000_000 } : {},
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
