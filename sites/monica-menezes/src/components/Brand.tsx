import { useId, useMemo } from 'react';
import { browHairs, BROW_VIEWBOX } from '../lib/brow';

// Monograma "MM" dourado, redesenhado a partir do logo da clínica (pedir o arquivo original).
export function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg className={`mono ${className}`} viewBox="0 0 92 56" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinejoin="miter" strokeLinecap="square">
        <path d="M6 52V8l24 30L54 8v44" strokeWidth="1.4" />
        <path d="M38 52V8l24 30L86 8v44" strokeWidth="1.4" />
        <path d="M6 8v44M38 8v44" strokeWidth="3.4" />
        <path d="M1 52h10M33 52h10M49 52h10M81 52h10" strokeWidth="1.2" />
      </g>
      <path d="M46 0l1.3 3.7L51 5l-3.7 1.3L46 10l-1.3-3.7L41 5l3.7-1.3z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  return (
    <span className={`logo logo--${tone}`}>
      <Monogram />
      <span className="logo-word">
        <span className="logo-name">Mônica Menezes</span>
        <span className="logo-sub">Beauty Clinic</span>
      </span>
    </span>
  );
}

export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0c1.2 9.6 4.4 15.6 20 20-15.6 4.4-18.8 10.4-20 20-1.2-9.6-4.4-15.6-20-20 15.6-4.4 18.8-10.4 20-20z" fill="currentColor" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Sobrancelha desenhada fio a fio (cada <path> tem pathLength=1 para animar o traço).
export function Brow({ count = 150, seed = 7, className = '' }: { count?: number; seed?: number; className?: string }) {
  const hairs = useMemo(() => browHairs(count, seed), [count, seed]);
  const gid = useId().replace(/:/g, '');
  return (
    <svg className={`brow ${className}`} viewBox={BROW_VIEWBOX} aria-hidden="true">
      <defs>
        <linearGradient id={`g${gid}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="var(--gold-deep)" />
          <stop offset="0.55" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-light)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#g${gid})`} strokeLinecap="round">
        {hairs.map((h, i) => (
          <path key={i} className="hair" d={h.d} strokeWidth={h.w} pathLength={1} />
        ))}
      </g>
    </svg>
  );
}
