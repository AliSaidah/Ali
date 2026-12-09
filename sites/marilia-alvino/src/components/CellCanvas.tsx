import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion';

// "Tecido em renovação": rede de células (Voronoi) em linhas douradas sobre preto, desenhada em WebGL.
// As células se movem devagar; onde o cursor ou o dedo passa, cada célula se divide em células menores,
// que depois voltam ao normal. Sem interação, um ponto passeia sozinho e faz o mesmo.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uCell;
uniform float uReveal;
uniform vec2 uOrigin;
uniform vec3 uTrail[12];

float hash1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
vec2 seed(vec2 c, float t){ vec2 o = hash2(c); return 0.5 + 0.38 * sin(t + 6.2831 * o); }

// x: distância ao núcleo, y: distância à parede da célula, z: identidade da célula
vec3 voro(vec2 x, float t){
  vec2 n = floor(x), f = fract(x);
  vec2 mg = vec2(0.0), mr = vec2(0.0);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + seed(n + g, t) - f;
    float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float bd = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = mg + vec2(float(i), float(j));
    vec2 r = g + seed(n + g, t) - f;
    if (dot(mr - r, mr - r) > 0.00001) bd = min(bd, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec3(sqrt(md), bd, hash1(n + mg));
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float t = uTime;

  // estímulo: soma das marcas deixadas pelo cursor
  float s = 0.0;
  for (int k = 0; k < 12; k++) {
    vec2 d = px - uTrail[k].xy;
    s += uTrail[k].z * exp(-dot(d, d) / (115.0 * 115.0));
  }
  s = clamp(s * 0.85, 0.0, 1.0);

  vec2 uv = px / uCell + vec2(t * 0.012, t * 0.004);
  vec3 a = voro(uv, t * 0.22);
  float lw = 1.15 / uCell;
  float wall = 1.0 - smoothstep(0.0, lw, a.y);
  float glow = exp(-a.y * uCell * 0.22) * 0.22;
  float nuc = smoothstep(0.075, 0.035, a.x);

  vec3 bg = vec3(0.047, 0.047, 0.051) + (a.z - 0.5) * 0.014;
  // interior levemente mais claro perto do núcleo: volume de célula
  bg += vec3(0.020, 0.017, 0.012) * (1.0 - smoothstep(0.0, 0.7, a.x));

  vec3 gold = vec3(0.80, 0.67, 0.43);
  float coarse = wall * (0.55 + 0.3 * s) + glow * (0.6 + 0.5 * s);

  // divisão: células menores aparecem onde há estímulo
  float fine = 0.0;
  float nucF = 0.0;
  if (s > 0.02) {
    vec3 b = voro(uv * 2.15 + 13.7, t * 0.35);
    float lwF = 1.0 / (uCell / 2.15);
    fine = (1.0 - smoothstep(0.0, lwF, b.y)) * smoothstep(0.05, 0.75, s);
    nucF = smoothstep(0.08, 0.035, b.x) * smoothstep(0.2, 0.9, s);
  }

  // abertura: a rede nasce a partir de um ponto e se espalha
  float r = length((px - uOrigin) / max(uRes.x, uRes.y));
  float show = smoothstep(uReveal * 1.6, uReveal * 1.6 - 0.18, r);

  vec3 col = bg;
  col += gold * coarse * show;
  col += gold * 0.8 * fine * show;
  col += gold * (nuc * 0.32 + nucF * 0.45) * show;

  // vinheta
  vec2 q = gl_FragCoord.xy / uRes - 0.5;
  col *= 1.0 - dot(q, q) * 0.9;
  // grão
  col += (hash1(gl_FragCoord.xy + fract(t) * 91.7) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}
`;

type Props = { className?: string; cell?: number; origin?: [number, number]; delay?: number; interactive?: boolean };

export function CellCanvas({ className, cell = 92, origin = [0.5, 0.42], delay = 0, interactive = true }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl || gl.isContextLost()) { canvas.classList.add('is-fallback'); return; }

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('uRes'), uTime = u('uTime'), uCell = u('uCell'), uReveal = u('uReveal'), uOrigin = u('uOrigin'), uTrail = u('uTrail');

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const dprMax = coarse ? 1.1 : 1.5;
    // qualidade adaptativa: se os quadros ficarem lentos, o canvas passa a ser desenhado com menos pixels
    let quality = 1;
    let dpr = 1, w = 1, h = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, dprMax) * quality;
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width * dpr)); h = Math.max(1, Math.round(r.height * dpr));
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // rastro: 12 marcas (x, y, força) em pixels do canvas
    const trail = new Float32Array(36);
    let head = 0, lastX = -999, lastY = -999, lastMove = -10;
    const mark = (x: number, y: number, f = 1) => {
      trail[head * 3] = x; trail[head * 3 + 1] = y; trail[head * 3 + 2] = f;
      head = (head + 1) % 12;
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
      if (x < 0 || y < 0 || x > w || y > h) return;
      lastMove = performance.now() / 1000;
      if (Math.hypot(x - lastX, y - lastY) > 34 * dpr) { mark(x, y, 0.6); lastX = x; lastY = y; }
    };
    if (interactive) window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true, raf = 0, t0 = performance.now(), reveal = reducedMotion ? 1 : 0;
    const start = performance.now() + delay * 1000;
    let autoPrev = 0, prevNow = 0, slowSum = 0, slowN = 0;
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      if (prevNow && quality > 0.5) {
        slowSum += now - prevNow; slowN++;
        if (slowN === 40) {
          if (slowSum / slowN > 24) { quality = Math.max(0.5, quality - 0.25); resize(); }
          slowSum = 0; slowN = 0;
        }
      }
      prevNow = now;
      if (now > start && reveal < 1) reveal = Math.min(1, reveal + 0.0085);
      // sem interação há 2,5 s: um ponto passeia sozinho em curva suave
      if (t - lastMove > 2.5 && t - autoPrev > 0.12 && reveal > 0.6) {
        autoPrev = t;
        const ax = (0.5 + 0.34 * Math.sin(t * 0.37) * Math.cos(t * 0.13)) * w;
        const ay = (0.5 + 0.30 * Math.sin(t * 0.29 + 1.3)) * h;
        mark(ax, ay, 0.4);
      }
      for (let k = 0; k < 12; k++) trail[k * 3 + 2] *= 0.962;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uCell, cell * dpr * (w < 700 * dpr ? 0.78 : 1));
      gl.uniform1f(uReveal, easeOut(reveal));
      gl.uniform2f(uOrigin, origin[0] * w, origin[1] * h);
      gl.uniform3fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reducedMotion) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf); prevNow = 0; slowSum = 0; slowN = 0;
      if (visible) raf = requestAnimationFrame(frame);
    }, { rootMargin: '80px' });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.deleteProgram(prog); gl.deleteBuffer(buf);
    };
  }, [cell, delay, interactive, origin[0], origin[1]]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

function easeOut(x: number) { return 1 - Math.pow(1 - x, 3); }
