// Molduras simples: navegador (computador) e celular, com leve inclinação 3D e zoom lento.
import React from 'react';
import { Video } from '@remotion/media';
import { Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, F } from './theme';

type Clip = { src: string; trimBefore: number; playbackRate?: number };

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Inclinação que se endireita devagar ao longo da cena + zoom lento.
export const Tilt: React.FC<{ dur: number; from?: [number, number]; to?: [number, number]; children: React.ReactNode }> = ({
  dur, from = [9, -12], to = [3, -4], children,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ perspective: 2200, perspectiveOrigin: '50% 40%' }}>
      <div
        style={{
          transformStyle: 'preserve-3d',
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [70, 0])}px`,
          rotate: `x ${interpolate(frame, [0, dur], [from[0], to[0]], { ...clamp, easing: Easing.out(Easing.quad) })}deg`,
          scale: interpolate(frame, [0, dur], [0.95, 1.04], clamp),
        }}
      >
        <div style={{ rotate: `y ${interpolate(frame, [0, dur], [from[1], to[1]], { ...clamp, easing: Easing.out(Easing.quad) })}deg` }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export const Browser: React.FC<{ clip: Clip; width: number; label?: string }> = ({ clip, width, label }) => {
  const h = Math.round((width * 900) / 1440);
  return (
    <div
      style={{
        width, borderRadius: 22, overflow: 'hidden', background: C.panel,
        boxShadow: '0 50px 120px -30px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.08), 0 0 90px -20px rgba(124,92,255,.35)',
      }}
    >
      <div style={{ height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px' }}>
        {[0, 1, 2].map((d) => (
          <span key={d} style={{ width: 13, height: 13, borderRadius: '50%', background: 'rgba(244,244,247,.18)' }} />
        ))}
        {label && (
          <div
            style={{
              marginLeft: 18, flex: 1, height: 30, borderRadius: 999, background: 'rgba(244,244,247,.07)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: F.sans, fontSize: 17, color: C.muted, letterSpacing: '0.01em',
            }}
          >
            {label}
          </div>
        )}
        {label && <span style={{ width: 59 }} />}
      </div>
      <div style={{ width, height: h, overflow: 'hidden', background: '#fff' }}>
        <Video
          src={staticFile(clip.src)}
          trimBefore={Math.round(clip.trimBefore * 30)}
          playbackRate={clip.playbackRate ?? 1}
          muted
          style={{ width, height: h, objectFit: 'cover', display: 'block' }}
        />
      </div>
    </div>
  );
};

export const Phone: React.FC<{ clip: Clip; screenW: number }> = ({ clip, screenW }) => {
  const screenH = Math.round((screenW * 844) / 390);
  const bez = 15;
  return (
    <div
      style={{
        width: screenW + bez * 2, padding: bez, borderRadius: 70, background: '#121019',
        boxShadow: '0 60px 120px -30px rgba(0,0,0,.8), inset 0 0 0 2px rgba(255,255,255,.12), 0 0 0 1px rgba(255,255,255,.06), 0 0 90px -20px rgba(124,92,255,.35)',
      }}
    >
      <div style={{ position: 'relative', width: screenW, height: screenH, borderRadius: 56, overflow: 'hidden', background: '#fff' }}>
        <Video
          src={staticFile(clip.src)}
          trimBefore={Math.round(clip.trimBefore * 30)}
          playbackRate={clip.playbackRate ?? 1}
          muted
          style={{ width: screenW, height: screenH, objectFit: 'cover', display: 'block' }}
        />
        <div style={{ position: 'absolute', top: 12, left: '50%', translate: '-50% 0', width: 118, height: 34, borderRadius: 999, background: '#000' }} />
      </div>
    </div>
  );
};
