import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `--mode html` (npm run build:html): prévia num HTML único com o conteúdo real, para enviar ao usuário.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'html' ? [viteSingleFile()] : [])],
  build: mode === 'html' ? { outDir: 'dist-html', assetsInlineLimit: 100_000_000 } : {},
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
