import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/oxanium';
import '@fontsource-variable/geist';
// Fraunces só aparece nos mini-sites conceito do simulador.
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
// Marcellus: só no estilo "Integra" do simulador (exemplo baseado num site nosso).
import '@fontsource/marcellus/400.css';
import './styles.css';
import App from './App';

// A página já chega pronta (pré-renderizada no build); aqui o React só "acorda" ela.
hydrateRoot(document.getElementById('root')!, <React.StrictMode><App /></React.StrictMode>);
