// Portfólio da 03 Agency: os momentos mais bonitos de cada site (cópias com nomes e fotos trocados).
// 1080x1920, 30 fps, ~49 s, sem texto (o usuário narra por cima) e logo da 03 no fim.
import React, { useEffect, useState } from 'react';
import { Video } from '@remotion/media';
import { AbsoluteFill, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Phone } from '../reel/Mockups';
import { F } from '../reel/theme';
import { C, W, H, fontsReady } from '../reel/theme';
import { AGENCY, DOT, LINE, THREE, VIEW_FULL, VIEW_MARK, VIOLET, ZERO } from '../reel/logo';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const pop = Easing.bezier(0.34, 1.56, 0.64, 1);
const X = 14; // quadros de transição (sobreposição entre trechos)

type Seg = { site: string; clip: string; kind: 'd' | 'm'; dur: number; trim: number; rate: number; pan?: [number, number] };

// Ordem e cortes: cada site tem um momento no celular e outro no computador.
const SEGS: Seg[] = [
  { site: 'Lívia Moraes', clip: 'liv-a-d', kind: 'd', pan: [0.05, 0.9], dur: 110, trim: 1.2, rate: 1.6 },
  { site: 'Lívia Moraes', clip: 'liv-b-m', kind: 'm', dur: 100, trim: 0.8, rate: 1.2 },
  { site: 'Helena Duarte', clip: 'hel-a-d', kind: 'd', pan: [0.1, 0.95], dur: 110, trim: 3.6, rate: 1.2 },
  { site: 'Helena Duarte', clip: 'hel-b-m', kind: 'm', dur: 100, trim: 1.0, rate: 1.3 },
  { site: 'Marina Lacerda', clip: 'mar-a-m', kind: 'm', dur: 110, trim: 0.5, rate: 1.4 },
  { site: 'Marina Lacerda', clip: 'mar-b-d', kind: 'd', pan: [0, 0.85], dur: 100, trim: 1.2, rate: 1.4 },
  { site: 'Renata Alves', clip: 'ren-a-m', kind: 'm', dur: 110, trim: 0.4, rate: 1.6 },
  { site: 'Renata Alves', clip: 'ren-b-d', kind: 'd', pan: [0.3, 0.6], dur: 100, trim: 1.2, rate: 1.3 },
  { site: 'Sofia Navarro', clip: 'sof-a-m', kind: 'm', dur: 110, trim: 0.7, rate: 1.6 },
  { site: 'Sofia Navarro', clip: 'sof-b-d', kind: 'd', pan: [0, 0.55], dur: 100, trim: 1.5, rate: 2.2 },
  { site: 'Clínica Aurora', clip: 'aur-a-m', kind: 'm', dur: 110, trim: 0.2, rate: 1.3 },
  { site: 'Clínica Aurora', clip: 'aur-b-d', kind: 'd', pan: [0.3, 0.6], dur: 100, trim: 1.5, rate: 1.3 },
  { site: '03 Agency', clip: 'age-a-m', kind: 'm', dur: 110, trim: 0.2, rate: 1.2 },
  { site: '03 Agency', clip: 'age-b-d', kind: 'd', pan: [0, 0.78], dur: 130, trim: 2.6, rate: 2.2 },
];

const OPEN = 66;
const END = 110;
const starts: number[] = [];
let cursor = OPEN - X;
for (const s of SEGS) { starts.push(cursor); cursor += s.dur - X; }
const END_START = cursor;
export const PORTFOLIO_FRAMES = END_START + END;
// Tempo de cada site (para o roteiro de narração).
export const TIMELINE = SEGS.map((s, i) => ({ site: s.site, start: starts[i] / 30, end: (starts[i] + s.dur) / 30 }));

// Fundo vivo: a própria gravação, ampliada e desfocada, tinge a tela com as cores do site.
const Ambiente: React.FC<{ src: string; trim: number; rate: number }> = ({ src, trim, rate }) => (
  <AbsoluteFill style={{ overflow: 'hidden' }}>
    <Video
      src={staticFile(src)} trimBefore={Math.round(trim * 30)} playbackRate={rate} muted
      style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', scale: 1.5, filter: 'blur(50px) saturate(1.4)', opacity: 0.75 }}
    />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(13,11,19,.05), rgba(13,11,19,.6) 85%)' }} />
  </AbsoluteFill>
);

// Janela de navegador alta: a página do computador ampliada, com um pan lento de um lado ao outro.
const JW = 940, JH = 1250, VW = Math.round((JH * 1440) / 900);
const Janela: React.FC<{ src: string; trim: number; rate: number; pan: [number, number]; dur: number }> = ({ src, trim, rate, pan, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], pan, { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <div style={{ width: JW, borderRadius: 26, overflow: 'hidden', background: C.panel, boxShadow: '0 60px 140px -30px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.1)' }}>
      <div style={{ height: 54, display: 'flex', alignItems: 'center', gap: 11, padding: '0 22px' }}>
        {[0, 1, 2].map((d) => <span key={d} style={{ width: 14, height: 14, borderRadius: '50%', background: 'rgba(244,244,247,.2)' }} />)}
        <div style={{ marginLeft: 16, flex: 1, height: 30, borderRadius: 999, background: 'rgba(244,244,247,.07)', fontFamily: F.sans }} />
      </div>
      <div style={{ position: 'relative', width: JW, height: JH, overflow: 'hidden', background: '#fff' }}>
        <Video src={staticFile(src)} trimBefore={Math.round(trim * 30)} playbackRate={rate} muted
          style={{ position: 'absolute', top: 0, left: 0, width: VW, height: JH, maxWidth: 'none', translate: `${-(VW - JW) * p}px 0px` }} />
      </div>
    </div>
  );
};

// Um trecho: entra subindo e crescendo, sai encolhendo e escurecendo.
const Trecho: React.FC<{ seg: Seg; idx: number }> = ({ seg, idx }) => {
  const f = useCurrentFrame();
  const d = seg.dur;
  const enter = interpolate(f, [0, X], [0, 1], { ...clamp, easing: ease });
  const exit = interpolate(f, [d - X, d], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const src = `portfolio/${seg.clip}.mp4`;
  const side = idx % 2 === 0 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit * 0.9) }}>
      <AbsoluteFill style={{ background: C.bg }} />
      <Ambiente src={src} trim={seg.trim} rate={seg.rate} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', perspective: 2400 }}>
        <div
          style={{
            translate: `0px ${interpolate(enter, [0, 1], [140, 0])}px`,
            scale: interpolate(f, [0, d], [0.97, 1.05], clamp) * interpolate(exit, [0, 1], [1, 0.92]),
            rotate: `y ${interpolate(f, [0, d], [9 * side, -3 * side], { ...clamp, easing: Easing.out(Easing.quad) })}deg`,
          }}
        >
          <div style={{ rotate: `x ${interpolate(f, [0, d], [6, 1], clamp)}deg` }}>
            {seg.kind === 'm'
              ? <Phone screenW={700} clip={{ src, trimBefore: seg.trim, playbackRate: seg.rate }} />
              : <Janela src={src} trim={seg.trim} rate={seg.rate} pan={seg.pan ?? [0, 1]} dur={d} />}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Abertura: a marca 03 do logo se monta e "abre" para o primeiro site.
const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const part = (a: number) => ({
    opacity: interpolate(f - a, [0, 10], [0, 1], clamp),
    translate: `0px ${interpolate(f - a, [0, 16], [26, 0], { ...clamp, easing: ease })}px`,
  });
  const out = interpolate(f, [OPEN - X - 4, OPEN], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const [vx, vy, vw, vh] = VIEW_MARK.split(' ').map(Number);
  const w = 560;
  return (
    <AbsoluteFill style={{ background: C.bg, opacity: 1 - out }}>
      <AbsoluteFill style={{ background: 'radial-gradient(600px 600px at 50% 50%, rgba(124,92,255,.22), transparent 70%)', opacity: interpolate(f, [0, 24], [0, 1], clamp) }} />
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ position: 'absolute', width: w, left: (W - w) / 2, top: (H - (w * vh) / vw) / 2, overflow: 'visible', scale: interpolate(out, [0, 1], [1, 2.4]) }}>
        <path d={DOT} fill={C.white} style={part(12)} />
        <path d={ZERO} fill={C.white} style={part(2)} />
        <path d={THREE} fill={C.white} style={part(7)} />
        <circle cx={790} cy={590} r={12} fill={C.violet} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', scale: interpolate(f, [22, 34], [0, 1], { ...clamp, easing: pop }) }} />
      </svg>
    </AbsoluteFill>
  );
};

// Fim: o logo completo se monta, com o ponto roxo por último.
const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const part = (a: number) => ({
    opacity: interpolate(f - a, [0, 10], [0, 1], clamp),
    translate: `0px ${interpolate(f - a, [0, 14], [18, 0], { ...clamp, easing: ease })}px`,
  });
  const [vx, vy, vw, vh] = VIEW_FULL.split(' ').map(Number);
  const w = 640;
  return (
    <AbsoluteFill style={{ background: C.bg, opacity: interpolate(f, [0, X], [0, 1], clamp) }}>
      <AbsoluteFill style={{ background: 'radial-gradient(650px 650px at 50% 50%, rgba(124,92,255,.24), transparent 70%)', opacity: interpolate(f, [6, 40], [0, 1], clamp) }} />
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ position: 'absolute', width: w, left: (W - w) / 2, top: (H - (w * vh) / vw) / 2, overflow: 'visible', scale: interpolate(f, [0, END], [0.96, 1.02], clamp) }}>
        <path d={DOT} fill={C.white} style={part(18)} />
        <path d={ZERO} fill={C.white} style={part(8)} />
        <path d={THREE} fill={C.white} style={part(12)} />
        <path d={LINE} fill={C.white} style={{ transformBox: 'fill-box', transformOrigin: '0 50%', scale: `${interpolate(f, [18, 36], [0, 1], { ...clamp, easing: ease })} 1` }} />
        <path d={AGENCY} fill={C.white} style={part(26)} />
        <circle cx={VIOLET.cx} cy={VIOLET.cy} r={VIOLET.r} fill={C.violet} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', scale: interpolate(f, [40, 52], [0, 1], { ...clamp, easing: pop }) }} />
      </svg>
    </AbsoluteFill>
  );
};

export const Portfolio03: React.FC = () => {
  const [handle] = useState(() => delayRender('fontes'));
  useEffect(() => { fontsReady.then(() => continueRender(handle)); }, [handle]);
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      {SEGS.map((s, i) => (
        <Sequence key={s.clip} from={starts[i]} durationInFrames={s.dur} premountFor={30}>
          <Trecho seg={s} idx={i} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={OPEN}><Abertura /></Sequence>
      <Sequence from={END_START} durationInFrames={END}><Fim /></Sequence>
    </AbsoluteFill>
  );
};
