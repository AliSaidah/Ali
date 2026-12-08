import { useId } from 'react';

/* Monograma "NC" (bordado dourado do jaleco). Provisório: trocar pelo logo original quando a clínica enviar. */
export function Monogram({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg className={`monogram ${className}`} viewBox="0 0 120 120" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <ellipse className="mono-ring" cx="60" cy="60" rx="54" ry="54" />
      <ellipse className="mono-ring mono-ring--in" cx="60" cy="60" rx="47" ry="47" />
      <text className="mono-n" x="46" y="77" textAnchor="middle">N</text>
      <text className="mono-c" x="72" y="77" textAnchor="middle">C</text>
    </svg>
  );
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.3Z" />
    </svg>
  );
}

/* Agulha dourada que "costura" a linha do método. */
export function Needle({ className = '' }: { className?: string }) {
  return (
    <svg className={`needle ${className}`} viewBox="0 0 64 12" aria-hidden="true">
      <path d="M2 6 C 14 4.6, 40 4.2, 58 5.2 a 1.6 1.6 0 0 1 0 1.6 C 40 7.8, 14 7.4, 2 6 Z" fill="currentColor" />
      <ellipse cx="53" cy="6" rx="3" ry="0.8" fill="var(--needle-eye, #3A2427)" />
    </svg>
  );
}

/* Linha de pontos (tracejado de bordado) desenhada por uma máscara: só a máscara anima. */
export function StitchPath({ d, viewBox, className = '' }: { d: string; viewBox: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`stitch-svg ${className}`} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse">
          <path className="stitch-draw" d={d} pathLength={1} />
        </mask>
      </defs>
      <path className="stitch-thread" d={d} mask={`url(#m${id})`} />
    </svg>
  );
}

/* Moldura bordada: quatro lados de pontos que se costuram em volta da foto. */
export function StitchFrame({ className = '' }: { className?: string }) {
  return (
    <span className={`frame ${className}`} aria-hidden="true">
      <span className="frame-side frame-side--t"><i /></span>
      <span className="frame-side frame-side--r"><i /></span>
      <span className="frame-side frame-side--b"><i /></span>
      <span className="frame-side frame-side--l"><i /></span>
    </span>
  );
}

/* Divisória de pontos que entra da esquerda. */
export function Seam({ className = '' }: { className?: string }) {
  return <span className={`seam ${className}`} aria-hidden="true"><i /></span>;
}
