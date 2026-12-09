// Portfólio da 03 Agency: os momentos mais bonitos de cada site (cópias com nomes e fotos trocados).
// 1080x1920, 30 fps, ~49 s, sem texto (o usuário narra por cima) e logo da 03 no fim.
import React, { useEffect, useState } from 'react';
import { Video } from '@remotion/media';
import { AbsoluteFill, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Browser, Phone } from '../reel/Mockups';
import { C, W, H, PAD, fontsReady } from '../reel/theme';
import { Type } from '../reel/Type';
import { AGENCY, DOT, LINE, THREE, VIEW_FULL, VIEW_MARK, VIOLET, ZERO } from '../reel/logo';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const pop = Easing.bezier(0.34, 1.56, 0.64, 1);
const X = 14; // quadros de transição (sobreposição entre trechos)

type Seg = { site: string; clip: string; kind: 'd' | 'm'; dur: number; trim: number; rate: number };

// Ordem e cortes: cada site tem um momento no celular e outro no computador.
const SEGS: Seg[] = [
  { site: 'Lívia Moraes', clip: 'liv-a-d', kind: 'd', dur: 110, trim: 1.2, rate: 1.6 },
  { site: 'Lívia Moraes', clip: 'liv-b-m', kind: 'm', dur: 100, trim: 0.8, rate: 1.2 },
  { site: 'Helena Duarte', clip: 'hel-a-d', kind: 'd', dur: 110, trim: 3.6, rate: 1.2 },
  { site: 'Helena Duarte', clip: 'hel-b-m', kind: 'm', dur: 100, trim: 1.0, rate: 1.3 },
  { site: 'Marina Lacerda', clip: 'mar-a-m', kind: 'm', dur: 110, trim: 0.5, rate: 1.4 },
  { site: 'Marina Lacerda', clip: 'mar-b-d', kind: 'd', dur: 100, trim: 1.2, rate: 1.4 },
  { site: 'Renata Alves', clip: 'ren-a-m', kind: 'm', dur: 110, trim: 0.4, rate: 1.6 },
  { site: 'Renata Alves', clip: 'ren-b-d', kind: 'd', dur: 100, trim: 1.2, rate: 1.3 },
  { site: 'Sofia Navarro', clip: 'sof-a-m', kind: 'm', dur: 110, trim: 0.7, rate: 1.6 },
  { site: 'Sofia Navarro', clip: 'sof-b-d', kind: 'd', dur: 100, trim: 1.5, rate: 2.2 },
  { site: 'Clínica Aurora', clip: 'aur-a-m', kind: 'm', dur: 110, trim: 0.2, rate: 1.3 },
  { site: 'Clínica Aurora', clip: 'aur-b-d', kind: 'd', dur: 100, trim: 1.5, rate: 1.3 },
  { site: '03 Agency', clip: 'age-a-m', kind: 'm', dur: 110, trim: 0.2, rate: 1.2 },
  { site: '03 Agency', clip: 'age-b-d', kind: 'd', dur: 130, trim: 2.6, rate: 2.2 },
];

const OPEN = 104;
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

// Dupla: o site no computador em cima e no celular na frente, no mesmo momento.
const Dupla: React.FC<{ seg: Seg; dur: number }> = ({ seg, dur }) => {
  const f = useCurrentFrame();
  const d = `portfolio/${seg.clip}.mp4`;
  const m = `portfolio/${seg.clip.replace(/-d$/, '-m')}.mp4`;
  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      <div style={{ position: 'absolute', left: 40, top: 420 }}>
        <Browser width={1000} clip={{ src: d, trimBefore: seg.trim, playbackRate: seg.rate }} />
      </div>
      <div style={{ position: 'absolute', right: 70, top: 940, translate: `0px ${interpolate(f, [0, dur], [70, -30], clamp)}px` }}>
        <Phone screenW={370} clip={{ src: m, trimBefore: seg.trim, playbackRate: seg.rate }} />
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
              : <Dupla seg={seg} dur={d} />}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Abertura: a marca 03 se monta e o texto entra letra por letra; depois "abre" para o primeiro site.
const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const part = (a: number) => ({
    opacity: interpolate(f - a, [0, 10], [0, 1], clamp),
    translate: `0px ${interpolate(f - a, [0, 16], [26, 0], { ...clamp, easing: ease })}px`,
  });
  const out = interpolate(f, [OPEN - X - 4, OPEN], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const [vx, vy, vw, vh] = VIEW_MARK.split(' ').map(Number);
  const w = 300;
  return (
    <AbsoluteFill style={{ background: C.bg, opacity: 1 - out }}>
      <AbsoluteFill style={{ background: 'radial-gradient(700px 700px at 50% 45%, rgba(124,92,255,.22), transparent 70%)', opacity: interpolate(f, [0, 24], [0, 1], clamp) }} />
      <AbsoluteFill style={{ scale: interpolate(out, [0, 1], [1, 1.25]) }}>
        <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ position: 'absolute', width: w, left: PAD, top: 640, overflow: 'visible' }}>
          <path d={DOT} fill={C.white} style={part(10)} />
          <path d={ZERO} fill={C.white} style={part(2)} />
          <path d={THREE} fill={C.white} style={part(6)} />
          <circle cx={790} cy={590} r={12} fill={C.violet} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', scale: interpolate(f, [18, 30], [0, 1], { ...clamp, easing: pop }) }} />
        </svg>
        <div style={{ position: 'absolute', left: PAD, right: PAD, top: 880 }}>
          <Type text="Alguns sites desenvolvidos pela 03." highlight="03" breakBefore={[2, 3]} start={14} perChar={1.0} size={104} weight={400} lineHeight={1.04} />
        </div>
      </AbsoluteFill>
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
