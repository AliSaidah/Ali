import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

/**
 * Espelho oval com vapor de spa. O visitante passa o cursor (ou o dedo) e desembaça.
 * Ao entrar na tela, uma "mão invisível" limpa uma faixa sozinha, para a foto aparecer mesmo sem interação.
 * Só desenha quando há movimento: sem laço contínuo de requestAnimationFrame.
 */
export function FogMirror({ src, alt, position = '50% 50%', className = '', auto = true, onWiped }:
  { src: string; alt: string; position?: string; className?: string; auto?: boolean; onWiped?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [clear, setClear] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const el = wrap.current!, cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, dpr = 1, last: { x: number; y: number } | null = null, wiped = 0, told = false;
    let brush: HTMLCanvasElement;

    const makeBrush = (r: number) => {
      const b = document.createElement('canvas');
      b.width = b.height = r * 2;
      const g = b.getContext('2d')!;
      const grd = g.createRadialGradient(r, r, 0, r, r, r);
      grd.addColorStop(0, 'rgba(0,0,0,1)');
      grd.addColorStop(0.55, 'rgba(0,0,0,.85)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(0, 0, r * 2, r * 2);
      return b;
    };

    const fog = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      const base = ctx.createLinearGradient(0, 0, w, h);
      base.addColorStop(0, 'rgba(251,248,243,.94)');
      base.addColorStop(0.5, 'rgba(244,238,228,.9)');
      base.addColorStop(1, 'rgba(236,226,210,.93)');
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      // gotículas de condensação (estáticas)
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < Math.round((w * h) / 260); i++) {
        const x = rnd() * w, y = rnd() * h, s = rnd() * 1.6 + 0.3;
        ctx.fillStyle = `rgba(255,255,255,${0.25 + rnd() * 0.45})`;
        ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
      }
      // escorridos
      for (let i = 0; i < 7; i++) {
        const x = rnd() * w, y0 = rnd() * h * 0.6, len = 40 + rnd() * 120;
        const grd = ctx.createLinearGradient(0, y0, 0, y0 + len);
        grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,0,0,.35)');
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = grd; ctx.fillRect(x, y0, 2.2, len);
        ctx.globalCompositeOperation = 'source-over';
      }
      brush = makeBrush(Math.max(36, Math.round(w * 0.13)) * dpr);
      wiped = 0;
    };

    const stamp = (x: number, y: number) => {
      const r = brush.width / dpr / 2;
      ctx.drawImage(brush, x - r, y - r, r * 2, r * 2);
    };
    const wipe = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out';
      if (last) {
        const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy);
        const step = Math.max(4, brush.width / dpr / 6);
        for (let s = step; s < dist; s += step) stamp(last.x + (dx * s) / dist, last.y + (dy * s) / dist);
        wiped += dist;
      }
      stamp(x, y);
      last = { x, y };
      if (!told && wiped > (w + h) * 1.4) { told = true; onWiped?.(); }
    };

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const move = (e: PointerEvent) => { const p = local(e); wipe(p.x, p.y); };
    const leave = () => { last = null; };

    fog();
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerup', leave);

    // limpeza automática ao entrar na tela: um "S" suave
    let raf = 0, started = false;
    const autoWipe = () => {
      if (started || !auto) return; started = true;
      // zigue-zague de quem passa a mão no espelho
      const path = [[0.2, 0.3], [0.8, 0.26], [0.18, 0.46], [0.84, 0.44], [0.2, 0.62], [0.8, 0.66], [0.32, 0.78]];
      const t0 = performance.now(), dur = 2200;
      const pts = (t: number) => {
        const f = t * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i;
        const e = k * k * (3 - 2 * k);
        return { x: w * (path[i][0] + (path[i + 1][0] - path[i][0]) * e), y: h * (path[i][1] + (path[i + 1][1] - path[i][1]) * e) };
      };
      last = null;
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        const p = pts(t); wipe(p.x, p.y);
        if (t < 1) raf = requestAnimationFrame(tick); else last = null;
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { setTimeout(autoWipe, 900); io.disconnect(); }
    }, { threshold: 0.45 });
    io.observe(el);

    let rw = window.innerWidth;
    const resize = () => { if (Math.abs(window.innerWidth - rw) > 40) { rw = window.innerWidth; fog(); started = false; autoWipe(); } };
    window.addEventListener('resize', resize);
    setClear(false);
    return () => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerup', leave);
      window.removeEventListener('resize', resize); io.disconnect(); cancelAnimationFrame(raf);
    };
  }, [auto, onWiped]);

  return (
    <div className={`mirror ${className}`}>
      <div className="mirror-frame" aria-hidden="true" />
      <div ref={wrap} className="mirror-glass">
        <img src={src} alt={alt} style={{ objectPosition: position }} decoding="async" />
        {!clear && <canvas ref={canvas} className="mirror-fog" aria-hidden="true" />}
        <span className="mirror-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Espelho simples, sem vapor (para as outras seções). */
export function Mirror({ src, alt, position = '50% 50%', className = '' }: { src: string; alt: string; position?: string; className?: string }) {
  return (
    <div className={`mirror ${className}`} data-mirror>
      <div className="mirror-frame" aria-hidden="true" />
      <div className="mirror-glass">
        <img src={src} alt={alt} style={{ objectPosition: position }} loading="lazy" decoding="async" />
        <span className="mirror-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
