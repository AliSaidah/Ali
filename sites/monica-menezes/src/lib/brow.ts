// Gerador de sobrancelha "fio a fio": cada fio é um traço curto que segue a direção natural dos pelos
// (na cabeça da sobrancelha sobem; no corpo deitam em direção à cauda, os de baixo subindo e os de
// cima descendo, como no nanoblading). Determinístico (semente fixa) para o desenho não mudar.

export const BROW_VIEWBOX = '0 0 400 110';

type Pt = { x: number; y: number };

// Linha central da sobrancelha (cúbica): cabeça à esquerda, arco a ~70%, cauda à direita.
const P = [
  { x: 16, y: 86 },
  { x: 120, y: 42 },
  { x: 250, y: 10 },
  { x: 392, y: 60 },
];

export function browPoint(t: number): Pt {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * P[0].x + b * P[1].x + c * P[2].x + d * P[3].x, y: a * P[0].y + b * P[1].y + c * P[2].y + d * P[3].y };
}

function browTangent(t: number): Pt {
  const u = 1 - t;
  const x = 3 * u * u * (P[1].x - P[0].x) + 6 * u * t * (P[2].x - P[1].x) + 3 * t * t * (P[3].x - P[2].x);
  const y = 3 * u * u * (P[1].y - P[0].y) + 6 * u * t * (P[2].y - P[1].y) + 3 * t * t * (P[3].y - P[2].y);
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

// Espessura: cheia na cabeça, afinando até a cauda.
const thickness = (t: number) => 5 + 42 * Math.pow(1 - t, 0.95) * (t < 0.08 ? 0.55 + t * 5.6 : 1);

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (e0: number, e1: number, x: number) => { const k = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return k * k * (3 - 2 * k); };

export type Hair = { d: string; t: number; w: number };

export function browHairs(count = 150, seed = 7): Hair[] {
  const r = rng(seed);
  const hairs: Hair[] = [];
  for (let i = 0; i < count; i++) {
    const t = Math.min(0.995, Math.pow((i + r() * 0.9) / count, 1.08));
    const c = browPoint(t);
    const tg = browTangent(t);
    const n = { x: -tg.y, y: tg.x }; // normal (aponta para baixo)
    const th = thickness(t);
    const v = (r() - 0.5) * 1.0; // -: em cima, +: embaixo
    const s = { x: c.x + n.x * v * th - tg.x * 4, y: c.y + n.y * v * th - tg.y * 4 };
    const along = Math.atan2(tg.y, tg.x);
    const head = (-78 + (r() - 0.5) * 14) * (Math.PI / 180);
    const body = along + (-v * 50 + (r() - 0.5) * 12) * (Math.PI / 180);
    const ang = lerp(head, body, smooth(0.04, 0.3, t));
    const len = lerp(24, 13, t) + r() * 7;
    const e = { x: s.x + Math.cos(ang) * len, y: s.y + Math.sin(ang) * len };
    // leve curvatura do fio
    const bend = len * (0.12 + r() * 0.1);
    const m = { x: (s.x + e.x) / 2 - Math.sin(ang) * bend * 0.3, y: (s.y + e.y) / 2 + Math.abs(Math.cos(ang)) * bend * 0.5 };
    hairs.push({ d: `M${s.x.toFixed(1)} ${s.y.toFixed(1)}Q${m.x.toFixed(1)} ${m.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`, t, w: lerp(1.7, 1.1, t) + r() * 0.3 });
  }
  return hairs.sort((a, b) => a.t - b.t);
}
