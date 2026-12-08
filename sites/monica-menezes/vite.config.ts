import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:html` gera dist-html/index.html (arquivo único, para mandar a prévia ao usuário).
export default defineConfig(({ mode }) => ({
  plugins: mode === 'html' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'html' ? { outDir: 'dist-html', assetsInlineLimit: 100_000_000 } : {},
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
