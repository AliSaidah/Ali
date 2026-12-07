import { B_PATH, B_VIEWBOX } from '../lib/logo';
import { site } from '../content';

export function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg className={`mono ${className}`} viewBox={B_VIEWBOX} aria-hidden="true">
      <path d={B_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function Logo() {
  const [first, ...rest] = site.name.split(' ');
  const last = rest.pop();
  return (
    <span className="logo">
      <Monogram />
      <span className="logo-bar" aria-hidden="true" />
      <span className="logo-word">{first} {rest.join(' ')} <b>{last}</b></span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M5.5 3H13v7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Curvinha dourada que antecede os rótulos (o "traço do contorno"). */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <svg viewBox="0 0 40 12" aria-hidden="true"><path pathLength={1} d="M1 9 C 10 9, 12 3, 20 3 S 30 9, 39 9" /></svg>
      <span>{children}</span>
    </p>
  );
}
