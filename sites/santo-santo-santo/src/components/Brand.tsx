import { useId } from 'react';
import { SEAL, ROSE, WORD, SEAL_OUTER, VIEW_LOGO } from '../lib/logo';

/* Logo completo (lacre + "santo santo santo"), vetorizado do arquivo da loja. */
export function Logo({ className = '', mono }: { className?: string; mono?: string }) {
  return (
    <svg className={`logo ${className}`} viewBox={VIEW_LOGO} role="img" aria-label="Santo Santo Santo">
      <path d={SEAL} fill={mono ?? 'var(--gold)'} fillRule="evenodd" />
      <path d={ROSE} fill={mono ? 'transparent' : 'var(--rose)'} fillRule="evenodd" />
      <path d={WORD} fill={mono ?? 'var(--gold)'} fillRule="evenodd" />
    </svg>
  );
}

/* Só o lacre, com a rosácea separada (para girar). */
export function Seal({ className = '' }: { className?: string }) {
  return (
    <svg className={`seal ${className}`} viewBox="0 20 540 520" aria-hidden="true" focusable="false">
      <path d={SEAL} fill="var(--gold)" fillRule="evenodd" />
      <g className="seal-rose"><path d={ROSE} fill="var(--rose)" fillRule="evenodd" /></g>
    </svg>
  );
}

/* Foto recortada no formato do lacre: a assinatura visual do site. */
export function SealPhoto({ src, alt, className = '', sizes = '600' }: { src: string; alt: string; className?: string; sizes?: '600' | '1024' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`sealphoto ${className}`} viewBox="0 20 540 520" role="img" aria-label={alt}>
      <defs><clipPath id={`c${id}`}><path d={SEAL_OUTER} /></clipPath></defs>
      <g clipPath={`url(#c${id})`}>
        <image href={`${src}-${sizes}.webp`} x="-10" y="10" width="560" height="560" preserveAspectRatio="xMidYMid slice" />
      </g>
      <path className="sealphoto-edge" d={SEAL_OUTER} fill="none" />
    </svg>
  );
}

export function Arrow({ dir = 'ne' }: { dir?: 'ne' | 'right' | 'left' | 'down' }) {
  const rot = { ne: 0, right: 45, left: -135, down: 135 }[dir];
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false" style={rot ? { rotate: `${rot}deg` } : undefined}>
      <path d="M4 12 L12 4 M5.5 4 H12 V10.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Icon({ name }: { name: 'truck' | 'card' | 'gift' | 'chat' }) {
  const d = {
    truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
    chat: 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5',
  }[name];
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

