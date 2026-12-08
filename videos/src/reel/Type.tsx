// Texto que entra letra por letra, de cinza para branco (ou roxo no destaque).
// O ponto final vira o ponto roxo do logo e aparece por último, como no site da 03.
import React from 'react';
import { Easing, interpolate, interpolateColors, useCurrentFrame } from 'remotion';
import { C, F } from './theme';

type Props = {
  text: string;
  start?: number; // quadro em que a primeira letra aparece
  perChar?: number; // quadros entre letras
  size: number;
  weight?: number;
  highlight?: string; // trecho em roxo
  violetDot?: boolean; // ponto final roxo
  color?: string;
  font?: string;
  lineHeight?: number;
  tracking?: string;
  style?: React.CSSProperties;
  breakBefore?: number[]; // quebra a linha antes destas palavras (índice)
};

export const Type: React.FC<Props> = ({
  text, start = 0, perChar = 1.2, size, weight = 400, highlight, violetDot = true,
  color = C.white, font = F.display, lineHeight = 1.04, tracking = '-0.03em', style, breakBefore = [],
}) => {
  const frame = useCurrentFrame();
  const hiStart = highlight ? text.indexOf(highlight) : -1;
  const hiEnd = hiStart >= 0 ? hiStart + highlight!.length : -1;
  const endsWithDot = violetDot && text.endsWith('.');
  const body = endsWithDot ? text.slice(0, -1) : text;

  let i = 0;
  const words = body.split(' ').map((word, wi) => {
    const chars = [...word].map((ch) => {
      const idx = i++;
      const f = frame - (start + idx * perChar);
      const target = idx >= hiStart && idx < hiEnd ? C.violet : color;
      return (
        <span
          key={idx}
          style={{
            opacity: interpolate(f, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            color: interpolateColors(Math.min(Math.max(f, 0), 14), [0, 14], [C.grey, target]),
          }}
        >
          {ch}
        </span>
      );
    });
    i++; // espaço
    return (
      <React.Fragment key={wi}>
        {breakBefore.includes(wi) && <br />}
        <span style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.26em' }}>{chars}</span>
      </React.Fragment>
    );
  });

  const dotF = frame - (start + body.length * perChar + 6);
  return (
    <div style={{ fontFamily: font, fontSize: size, fontWeight: weight, lineHeight, letterSpacing: tracking, ...style }}>
      {words}
      {endsWithDot && (
        <span
          style={{
            display: 'inline-block', width: '0.15em', height: '0.15em', borderRadius: '50%',
            background: C.violet, marginLeft: '-0.2em', verticalAlign: 'baseline',
            scale: interpolate(dotF, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
          }}
        />
      )}
    </div>
  );
};
