import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion, getLenis } from '../lib/motion';
import { contact } from '../content';
import { nav } from '../routes';
import { DOT, ZERO, THREE, LINE, AGENCY, VIOLET, VIEW_MARK, VIEW_FULL } from '../lib/logo';

/* Seta em SVG (os caracteres ↗ ↓ viram emoji no iPhone). */
const ROT = { ne: 0, down: 135, right: 45 } as const;
export function Arrow({ dir = 'ne' }: { dir?: keyof typeof ROT }) {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"
      style={ROT[dir] ? { rotate: `${ROT[dir]}deg` } : undefined}>
      <path d="M4 12 L12 4 M5.5 4 H12 V10.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Ponto roxo do logo, usado como "ponto final" dos títulos. */
export function Dot() {
  return <span className="vdot" aria-hidden="true" />;
}

/* Marca "03" do logo (ponto branco, zero com ponto central e três), em SVG. */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox={VIEW_MARK} aria-hidden="true" focusable="false">
      <path className="mk-dot" d={DOT} />
      <path className="mk-zero" d={ZERO} fillRule="evenodd" />
      <path className="mk-three" d={THREE} />
    </svg>
  );
}

/* Logo completo (empilhado), como no arquivo original. */
export function LogoFull({ className = '' }: { className?: string }) {
  return (
    <svg className={`logo-full ${className}`} viewBox={VIEW_FULL} role="img" aria-label="03 Agency">
      <path d={DOT} /><path d={ZERO} fillRule="evenodd" /><path d={THREE} />
      <path d={LINE} /><path d={AGENCY} fillRule="evenodd" />
      <circle cx={VIOLET.cx} cy={VIOLET.cy} r={VIOLET.r} fill="var(--violet)" />
    </svg>
  );
}

/* Versão horizontal para o menu: marca + AGENCY + ponto roxo. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <Mark />
      <span className="logo-word">Agency<Dot /></span>
    </span>
  );
}

export function Nav({ current }: { current: string }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    if (!reducedMotion) gsap.fromTo('.nav > *', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, delay: 0.2, clearProps: 'transform' });
  }, { scope: ref });

  // Menu do celular: trava a rolagem e fecha com Esc.
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) getLenis()?.stop(); else getLenis()?.start();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove('menu-open'), []);

  const isActive = (path: string) => current === path || (path !== '/' && current.startsWith(path));

  return (
    <header ref={ref} className={`nav-wrap${open ? ' is-open' : ''}`}>
      <nav className="nav" aria-label="Principal">
        <a href="/" className="nav-logo" aria-label="03 Agency, início"><Logo /></a>
        <ul className="nav-links">
          {nav.map((l) => (
            <li key={l.path}><a href={l.path} aria-current={isActive(l.path) ? 'page' : undefined}>{l.label}</a></li>
          ))}
        </ul>
        <a className="nav-cta" href={contact.href} target="_blank" rel="noopener noreferrer">Prévia grátis <Arrow /></a>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          <span className="menu-btn-label">{open ? 'Fechar' : 'Menu'}</span>
          <span className="menu-btn-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </nav>
      <div className="mnav" id="mnav" hidden={!open}>
        <ul className="mnav-links">
          <li><a href="/" aria-current={current === '/' ? 'page' : undefined} onClick={() => setOpen(false)}><span>00</span>Início</a></li>
          {nav.map((l, i) => (
            <li key={l.path}><a href={l.path} aria-current={isActive(l.path) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{String(i + 1).padStart(2, '0')}</span>{l.label}</a></li>
          ))}
        </ul>
        <a className="btn btn--violet mnav-cta" href={contact.href} target="_blank" rel="noopener noreferrer">Quero minha prévia grátis <Arrow /></a>
      </div>
    </header>
  );
}
