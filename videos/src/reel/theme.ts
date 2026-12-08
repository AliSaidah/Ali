// Identidade da 03 Agency (de sites/03-agency/src/styles.css).
import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

export const C = {
  bg: '#0D0B13',
  white: '#F4F4F7',
  muted: '#8E8E99',
  grey: '#4A4656', // cinza de partida das letras
  violet: '#7C5CFF',
  violetDeep: '#6646F0',
  violetLight: '#A592FF',
  panel: '#1A1626',
  line: 'rgba(244,244,247,0.12)',
  green: '#34D399',
};

export const F = {
  display: "'Oxanium', system-ui, sans-serif",
  sans: "'Geist', system-ui, sans-serif",
};

// Reels 1080x1920: nada importante nos 250 px do topo nem nos 400 px de baixo.
export const W = 1080;
export const H = 1920;
export const SAFE_TOP = 250;
export const SAFE_BOTTOM = H - 400; // 1520
export const PAD = 84;

export const fontsReady = Promise.all([
  loadFont({ family: 'Oxanium', url: staticFile('fonts/oxanium-latin-wght-normal.woff2'), weight: '200 800' }),
  loadFont({ family: 'Geist', url: staticFile('fonts/geist-latin-wght-normal.woff2'), weight: '100 900' }),
]);
