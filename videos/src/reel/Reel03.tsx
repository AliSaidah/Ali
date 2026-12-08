// Reels da 03 Agency: "Como funciona", com prévias reais (cópias com nomes e fotos trocados).
// 1080x1920, 30 fps, 23 s, sem áudio.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Easing, Sequence, continueRender, delayRender, interpolate, useCurrentFrame } from 'remotion';
import { Browser, Phone, Tilt } from './Mockups';
import { Type } from './Type';
import { C, F, PAD, SAFE_BOTTOM, SAFE_TOP, W, fontsReady } from './theme';
import { AGENCY, DOT, LINE, THREE, VIEW_FULL, VIEW_MARK, VIOLET, ZERO } from './logo';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const pop = Easing.bezier(0.34, 1.56, 0.64, 1);

// Tempos (quadros a 30 fps)
export const T = {
  hook: [0, 90], veja: [90, 60], p1: [150, 120], p2: [270, 120], p3: [390, 120], sites: [510, 90], fim: [600, 90],
} as const;
export const REEL_FRAMES = 690;

// Fundo: grafite arroxeado com brilhos roxos suaves (como o site).
const Fundo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(900px 700px at ${interpolate(f, [0, 690], [20, 34])}% ${interpolate(f, [0, 690], [18, 26])}%, rgba(124,92,255,.20), transparent 70%),
            radial-gradient(800px 800px at ${interpolate(f, [0, 690], [88, 72])}% ${interpolate(f, [0, 690], [82, 70])}%, rgba(102,70,240,.16), transparent 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Entrada e saída curtas e suaves de cada cena.
const Cena: React.FC<{ dur: number; last?: boolean; children: React.ReactNode }> = ({ dur, last, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(f, last ? [0, 8] : [0, 8, dur - 8, dur], last ? [0, 1] : [0, 1, 1, 0], clamp),
        translate: `0px ${interpolate(f, [dur - 8, dur], [0, last ? 0 : -24], clamp)}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Marca 03 do logo, gigante e tom sobre tom, ao fundo do gancho.
const MarcaFundo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg
      viewBox={VIEW_MARK}
      style={{
        position: 'absolute', width: 1500, left: (W - 1500) / 2 + 160, top: 640,
        opacity: interpolate(f, [0, 30], [0, 0.06], clamp), scale: interpolate(f, [0, 150], [1, 1.06], clamp),
      }}
    >
      <path d={ZERO} fill={C.white} />
      <path d={THREE} fill={C.white} />
    </svg>
  );
};

const Kicker: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const f = useCurrentFrame() - delay;
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.display, fontSize: 28, fontWeight: 500,
        letterSpacing: '0.32em', textTransform: 'uppercase', color: C.muted,
        opacity: interpolate(f, [0, 10], [0, 1], clamp), translate: `0px ${interpolate(f, [0, 14], [16, 0], { ...clamp, easing: ease })}px`,
      }}
    >
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: C.violet }} />
      {text}
    </div>
  );
};

// 1 · Gancho
const Gancho: React.FC = () => (
  <Cena dur={T.hook[1]}>
    <MarcaFundo />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 620 }}>
      <Kicker text="03 Agency" />
      <Type
        text="Pensando em fazer um site pra sua clínica?"
        highlight="sua clínica?"
        start={6}
        perChar={1.15}
        size={118}
        weight={400}
        style={{ marginTop: 40 }}
      />
    </div>
  </Cena>
);

// 2 · Veja como funciona
const Veja: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Cena dur={T.veja[1]}>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: 700 }}>
        <Type text="Veja como funciona na 03:" start={2} perChar={1.1} size={118} weight={400} />
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 70 }}>
          {[1, 2, 3].map((n, i) => {
            const g = f - (24 + i * 6);
            return (
              <React.Fragment key={n}>
                {i > 0 && (
                  <div
                    style={{
                      width: 110, height: 2, background: C.line, transformOrigin: '0 50%',
                      scale: `${interpolate(g, [-4, 6], [0, 1], { ...clamp, easing: ease })} 1`,
                    }}
                  />
                )}
                <div
                  style={{
                    width: 84, height: 84, borderRadius: '50%', border: `2px solid ${C.violet}`, display: 'grid', placeItems: 'center',
                    fontFamily: F.display, fontSize: 36, fontWeight: 500, color: C.white,
                    opacity: interpolate(g, [0, 6], [0, 1], clamp), scale: interpolate(g, [0, 10], [0.6, 1], { ...clamp, easing: pop }),
                  }}
                >
                  {n}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </Cena>
  );
};

const Selo: React.FC<{ at: number; children: React.ReactNode; style: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame() - at;
  return (
    <div
      style={{
        position: 'absolute', display: 'inline-flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 999,
        fontFamily: F.display, fontSize: 42, fontWeight: 600, letterSpacing: '0.01em',
        opacity: interpolate(f, [0, 6], [0, 1], clamp), scale: interpolate(f, [0, 12], [0.7, 1], { ...clamp, easing: pop }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Passo: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => (
  <>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: SAFE_TOP + 50 }}>
      <Type text={text} start={4} perChar={1.0} size={82} weight={400} lineHeight={1.08} />
    </div>
    {children}
  </>
);

// 3 · Prévia grátis (Lívia Moraes, computador)
const Passo1: React.FC = () => (
  <Cena dur={T.p1[1]}>
    <Passo text="1. A gente monta uma prévia grátis.">
      <div style={{ position: 'absolute', left: (W - 1000) / 2, top: 660 }}>
        <Sequence from={6} layout="none">
          <Tilt dur={114}>
            <Browser width={1000} label="Prévia · Lívia Moraes" clip={{ src: 'rec/tania-brito-d.mp4', trimBefore: 0.7 }} />
          </Tilt>
        </Sequence>
      </div>
      <Selo at={40} style={{ right: 30, top: 600, background: C.violet, color: '#fff', boxShadow: '0 20px 50px -12px rgba(124,92,255,.7)' }}>
        Grátis
      </Selo>
    </Passo>
  </Cena>
);

// Anotação de ajuste que vira "feito".
const Nota: React.FC<{ at: number; done: number; text: string; style: React.CSSProperties }> = ({ at, done, text, style }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [done, done + 8], [0, 1], { ...clamp, easing: ease });
  return (
    <div
      style={{
        position: 'absolute', display: 'inline-flex', alignItems: 'center', gap: 14, padding: '14px 24px 14px 14px', borderRadius: 999,
        background: 'rgba(26,22,38,.94)', border: `1.5px solid ${C.violet}`, color: C.white,
        fontFamily: F.sans, fontSize: 30, fontWeight: 500, boxShadow: '0 20px 50px -16px rgba(0,0,0,.7)',
        opacity: interpolate(f - at, [0, 6], [0, 1], clamp), scale: interpolate(f - at, [0, 12], [0.7, 1], { ...clamp, easing: pop }),
        ...style,
      }}
    >
      <span
        style={{
          width: 42, height: 42, borderRadius: '50%', display: 'grid', placeItems: 'center',
          background: d > 0.5 ? C.violet : 'transparent', border: `2px solid ${C.violet}`,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ opacity: d }}>
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - d)} />
        </svg>
      </span>
      {text}
    </div>
  );
};

// 4 · Ajustes (Marina Lacerda, computador rolando: cuidados → método)
const Passo2: React.FC = () => (
  <Cena dur={T.p2[1]}>
    <Passo text="2. Ajustamos cada detalhe com você.">
      <div style={{ position: 'absolute', left: (W - 1000) / 2, top: 660 }}>
        <Sequence from={6} layout="none">
          <Tilt dur={114} from={[9, 12]} to={[3, 4]}>
            <Browser width={1000} label="Prévia · Marina Lacerda" clip={{ src: 'rec/nayara-camargo-d.mp4', trimBefore: 9.3, playbackRate: 1.5 }} />
          </Tilt>
        </Sequence>
      </div>
      <Nota at={34} done={62} text="Ajustar o texto" style={{ left: 30, top: 1130 }} />
      <Nota at={50} done={80} text="Trocar a foto" style={{ right: 30, top: 1240 }} />
    </Passo>
  </Cena>
);

// 5 · No ar (Renata Alves, celular)
const Passo3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Cena dur={T.p3[1]}>
      <Passo text="3. Seu site no ar.">
        <div style={{ position: 'absolute', left: (W - 450) / 2, top: 500 }}>
          <Sequence from={6} layout="none">
            <Tilt dur={114} from={[7, -14]} to={[2, -5]}>
              <Phone screenW={420} clip={{ src: 'rec/eliane-borges-m.mp4', trimBefore: 0.4 }} />
            </Tilt>
          </Sequence>
        </div>
        <Selo at={36} style={{ right: 60, top: 600, background: 'rgba(26,22,38,.94)', color: C.white, border: '1.5px solid rgba(244,244,247,.16)', boxShadow: '0 20px 50px -16px rgba(0,0,0,.7)' }}>
          <span
            style={{
              width: 18, height: 18, borderRadius: '50%', background: C.green,
              boxShadow: `0 0 0 ${interpolate((f % 40) / 40, [0, 1], [0, 12])}px rgba(52,211,153,${interpolate((f % 40) / 40, [0, 1], [0.45, 0])})`,
            }}
          />
          No ar
        </Selo>
      </Passo>
    </Cena>
  );
};

// 6 · "Menos link na bio. O site que a sua clínica merece." + sites em sequência rápida, com o nome embaixo
const SITES = [
  { nome: 'Helena Duarte', src: 'rec/bia-rodrigues-d.mp4', t: 6.6 },
  { nome: 'Marina Lacerda', src: 'rec/nayara-camargo-d.mp4', t: 3.0 },
  { nome: 'Renata Alves', src: 'rec/eliane-borges-d.mp4', t: 3.0 },
  { nome: 'Sofia Navarro', src: 'rec/carolina-baron-d.mp4', t: 3.2 },
  { nome: 'Lívia Moraes', src: 'rec/tania-brito-d.mp4', t: 3.0 },
];
const CARD = 880;
const GAP = 64;
const Sites: React.FC = () => {
  const f = useCurrentFrame();
  // índice central: segura ~0,4 s em cada site e desliza em 7 quadros
  const c = interpolate(f, [16, 23, 32, 39, 48, 55, 64, 71], [0, 1, 1, 2, 2, 3, 3, 4], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Cena dur={T.sites[1]}>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: SAFE_TOP + 50 }}>
        <Type text="Menos link na bio." start={2} perChar={0.9} size={78} weight={400} lineHeight={1.08} />
        <Type text="O site que a sua clínica merece." highlight="sua clínica" breakBefore={[4]} start={22} perChar={0.85} size={78} weight={400} lineHeight={1.08} style={{ marginTop: 6 }} />
      </div>
      {SITES.map((s, i) => {
        const dist = Math.min(Math.abs(i - c), 1.4);
        return (
          <div
            key={s.nome}
            style={{
              position: 'absolute', top: 720, left: W / 2 - CARD / 2 + (i - c) * (CARD + GAP), width: CARD,
              opacity: interpolate(dist, [0, 1], [1, 0.4], clamp) * interpolate(f, [0, 10], [0, 1], clamp),
              scale: interpolate(dist, [0, 1], [1, 0.86], clamp),
            }}
          >
            <Browser width={CARD} clip={{ src: s.src, trimBefore: s.t }} />
            <div
              style={{
                marginTop: 44, textAlign: 'center', fontFamily: F.display, fontSize: 58, fontWeight: 400,
                letterSpacing: '-0.02em', color: interpolateColor(dist),
              }}
            >
              {s.nome}
            </div>
          </div>
        );
      })}
    </Cena>
  );
};
const interpolateColor = (d: number) => (d < 0.5 ? C.white : C.muted);

// 7 · Tela final
const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const part = (a: number) => ({
    opacity: interpolate(f - a, [0, 10], [0, 1], clamp),
    translate: `0px ${interpolate(f - a, [0, 14], [18, 0], { ...clamp, easing: ease })}px`,
  });
  const [vx, vy, vw, vh] = VIEW_FULL.split(' ').map(Number);
  const logoW = 600;
  return (
    <Cena dur={T.fim[1]} last>
      <div
        style={{
          position: 'absolute', left: (W - 900) / 2, top: 420, width: 900, height: 900, borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(124,92,255,.22), transparent)', opacity: interpolate(f, [0, 30], [0, 1], clamp),
        }}
      />
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ position: 'absolute', width: logoW, left: (W - logoW) / 2, top: 520, overflow: 'visible' }}>
        <path d={DOT} fill={C.white} style={part(10)} />
        <path d={ZERO} fill={C.white} style={part(2)} />
        <path d={THREE} fill={C.white} style={part(6)} />
        <path
          d={LINE}
          fill={C.white}
          style={{ transformBox: 'fill-box', transformOrigin: '0 50%', scale: `${interpolate(f, [12, 28], [0, 1], { ...clamp, easing: ease })} 1` }}
        />
        <path d={AGENCY} fill={C.white} style={part(18)} />
        <circle
          cx={VIOLET.cx} cy={VIOLET.cy} r={VIOLET.r} fill={C.violet}
          style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', scale: interpolate(f, [30, 42], [0, 1], { ...clamp, easing: pop }) }}
        />
      </svg>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: 1110, textAlign: 'center' }}>
        <Type text="@zerotres.agency" start={34} perChar={1.0} size={62} weight={500} tracking="0" font={F.sans} violetDot={false} />
        <Type
          text="Prévia grátis, sem compromisso"
          start={50}
          perChar={0.8}
          size={52}
          weight={400}
          tracking="-0.01em"
          violetDot={false}
          style={{ marginTop: 26 }}
        />
      </div>
    </Cena>
  );
};

export const Reel03: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const [handle] = useState(() => delayRender('fontes'));
  useEffect(() => {
    fontsReady.then(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill style={{ background: C.bg, color: C.white, overflow: 'hidden' }}>
      <Fundo />
      <Sequence from={T.hook[0]} durationInFrames={T.hook[1]}><Gancho /></Sequence>
      <Sequence from={T.veja[0]} durationInFrames={T.veja[1]}><Veja /></Sequence>
      <Sequence from={T.p1[0]} durationInFrames={T.p1[1]}><Passo1 /></Sequence>
      <Sequence from={T.p2[0]} durationInFrames={T.p2[1]}><Passo2 /></Sequence>
      <Sequence from={T.p3[0]} durationInFrames={T.p3[1]}><Passo3 /></Sequence>
      <Sequence from={T.sites[0]} durationInFrames={T.sites[1]}><Sites /></Sequence>
      <Sequence from={T.fim[0]} durationInFrames={T.fim[1]}><Fim /></Sequence>
      {guides && (
        <>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: SAFE_TOP, background: 'rgba(255,0,80,.18)', borderBottom: '2px dashed #ff3d7f' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: SAFE_BOTTOM, bottom: 0, background: 'rgba(255,0,80,.18)', borderTop: '2px dashed #ff3d7f' }} />
        </>
      )}
    </AbsoluteFill>
  );
};
