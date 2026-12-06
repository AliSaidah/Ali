import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/oxanium';
import '@fontsource-variable/geist';
// Fraunces só aparece nos mini-sites conceito do simulador.
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import './styles.css';
import App from './App';
import { findRoute } from './routes';
import { getLenis } from './lib/motion';

// Na prévia de arquivo único (só para mostrar ao usuário), as páginas trocam sem recarregar.
declare const __PREVIEW__: boolean;

const start = __PREVIEW__ ? '/' : location.pathname;
// A página já chega pronta (pré-renderizada no build); aqui o React só "acorda" ela.
const root = hydrateRoot(document.getElementById('root')!, <React.StrictMode><App key={start} route={findRoute(start)} /></React.StrictMode>);

if (__PREVIEW__) {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest('a');
    const href = a?.getAttribute('href') ?? '';
    if (!href.startsWith('/')) return;
    e.preventDefault();
    root.render(<React.StrictMode><App key={href} route={findRoute(href)} /></React.StrictMode>);
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  });
}
