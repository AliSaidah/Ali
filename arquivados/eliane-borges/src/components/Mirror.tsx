import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { EB_PATH, EB_VIEWBOX } from '../lib/logo';

/*
 * O espelho embaçado: a foto fica atrás de uma camada de névoa (canvas).
 * Ao entrar, um dedo escreve o "eb" do logo no vapor e, em seguida, uma mão limpa o espelho.
 * No computador, passar o mouse sobre o espelho limpa mais um pouco.
 */

type Dab = [number, number, number]; // x, y, raio (normalizados pela largura)

export function Mirror({ src, fog, alt, play }: { src: string; fog: string; alt: string; play: boolean }) {
  const glass = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sheen = useRef<HTMLSpanElement>(null);
  const state = useRef({ dabs: [] as Dab[], letters: 0, ready: false, img: null as HTMLImageElement | null });

  // Desenha a névoa (e reaplica o que já foi limpo) no tamanho atual.
  const paint = () => {
    const c = canvas.current, s = state.current;
    if (!c || !s.img) return;
    const ctx = c.getContext('2d')!;
    const w = c.width, h = c.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    // foto desfocada + véu rosado (a névoa)
    const ir = s.img.width / s.img.height, cr = w / h;
    const dw = cr > ir ? w : h * ir, dh = cr > ir ? w / ir : h;
    ctx.drawImage(s.img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    const veil = ctx.createRadialGradient(w / 2, h * 0.45, w * 0.1, w / 2, h / 2, w * 0.85);
    veil.addColorStop(0, 'rgba(248,238,233,0.30)');
    veil.addColorStop(1, 'rgba(248,238,233,0.62)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, w, h);
    // gotinhas de vapor
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 160; i++) {
      const x = rnd() * w, y = rnd() * h, r = (0.6 + rnd() * 2.2) * (w / 420);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(120,70,70,0.10)';
      ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.45, r * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    if (s.letters > 0) writeLetters(s.letters);
    s.dabs.forEach(([x, y, r]) => dab(x, y, r, false));
  };

  const dab = (nx: number, ny: number, nr: number, record = true) => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const w = c.width, x = nx * w, y = ny * w, r = nr * w;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.9)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (record) state.current.dabs.push([nx, ny, nr]);
  };

  // "Escreve" o monograma no vapor, da esquerda para a direita (p de 0 a 1).
  const writeLetters = (p: number) => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const [vx, vy, vw, vh] = EB_VIEWBOX.split(' ').map(Number);
    const w = c.width, h = c.height;
    const scale = (w * 0.78) / vw;
    const ox = (w - vw * scale) / 2 - vx * scale;
    const oy = h * 0.52 - (vh * scale) / 2 - vy * scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, (w * 0.11) + w * 0.78 * p, h);
    ctx.clip();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fill(new Path2D(EB_PATH), 'evenodd');
    ctx.restore();
  };

  useEffect(() => {
    if (reducedMotion) return;
    const c = canvas.current!, el = glass.current!;
    const img = new Image();
    img.src = fog;
    const size = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      paint();
    };
    img.onload = () => { state.current.img = img; state.current.ready = true; size(); c.classList.add('is-on'); };
    const ro = new ResizeObserver(() => state.current.ready && size());
    ro.observe(el);

    // Mouse limpa o espelho (só com mouse, para não atrapalhar a rolagem no celular).
    let last: [number, number] | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !state.current.ready) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.width;
      const steps = last ? Math.ceil(Math.hypot(x - last[0], y - last[1]) / 0.02) : 1;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        dab(last ? last[0] + (x - last[0]) * t : x, last ? last[1] + (y - last[1]) * t : y, 0.085);
      }
      last = [x, y];
    };
    const leave = () => { last = null; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { ro.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);

  useEffect(() => {
    if (!play || reducedMotion) return;
    const s = state.current;
    const ratio = () => (canvas.current ? canvas.current.height / canvas.current.width : 1.33);
    const write = { p: 0 };
    const wipe = { t: 0 };
    let lastT = 0;
    // A mão limpa em zigue-zague, de cima para baixo, deixando névoa nas bordas.
    const wipeAt = (t: number) => {
      const H = ratio();
      return [0.5 + 0.27 * Math.sin(t * Math.PI * 3.5 - Math.PI / 2), H * (0.16 + 0.7 * t)] as const;
    };
    const tl = gsap.timeline({ delay: 0.35 });
    const wait = () => new Promise<void>((res) => { const check = () => (s.ready ? res() : setTimeout(check, 50)); check(); });
    let killed = false;
    wait().then(() => {
      if (killed) return;
      tl.to(write, {
        p: 1, duration: 1.25, ease: 'power1.inOut',
        onUpdate: () => { s.letters = write.p; writeLetters(write.p); },
      })
        .to(wipe, {
          t: 1, duration: 1.5, ease: 'power2.inOut',
          onUpdate: () => {
            const steps = Math.max(1, Math.ceil((wipe.t - lastT) / 0.004));
            for (let i = 1; i <= steps; i++) {
              const [x, y] = wipeAt(lastT + ((wipe.t - lastT) * i) / steps);
              dab(x, y, 0.2);
            }
            lastT = wipe.t;
          },
        }, '+=0.45')
        .fromTo(sheen.current, { xPercent: -160, autoAlpha: 1 }, { xPercent: 340, autoAlpha: 0, duration: 1.4, ease: 'power2.inOut' }, '-=0.5');
    });
    return () => { killed = true; tl.kill(); };
  }, [play]);

  return (
    <div className="mirror">
      <div ref={glass} className="mirror-glass">
        <img className="mirror-photo" src={src} alt={alt} width={680} height={907} fetchPriority="high" />
        <canvas ref={canvas} className="mirror-fog" aria-hidden="true" style={reducedMotion ? { display: 'none' } : { backgroundImage: `url(${fog})` }} />
        <span ref={sheen} className="mirror-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
