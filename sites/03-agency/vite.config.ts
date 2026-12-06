import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: { __PREVIEW__: 'false' },
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
});
