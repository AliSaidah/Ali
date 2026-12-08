import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:file` gera a prévia em um único HTML (fotos e fontes embutidas) para enviar ao usuário.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'file' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'file' ? { outDir: 'dist-file', assetsInlineLimit: 100_000_000 } : {},
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
}));
