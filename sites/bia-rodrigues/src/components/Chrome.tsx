import { useEffect, useRef, useState } from 'react';
import { site, preview, bookHref } from '../content';
import { gsap, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';
import { Logo, Arrow } from './Brand';

const links = [
  { href: '#protocolos', label: 'Protocolos' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#verao', label: 'Projeto Verão' },
  { href: '#beatriz', label: 'Quem atende' },
  { href: '#contato', label: 'Contato' },
];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => ref.current?.classList.toggle('is-solid', window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); }, [open]);
  useGSAP(() => {
    if (!open || reducedMotion) return;
    gsap.fromTo('.mmenu li', { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 });
  }, { dependencies: [open] });
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); setOpen(false); scrollToTarget(h); };
  return (
    <>
      <header ref={ref} className="nav-wrap">
        <nav className="nav wrap" aria-label="Principal">
          <a href="#inicio" className="nav-logo" onClick={(e) => go(e, '#inicio')} aria-label={`${site.name}, início`}><Logo /></a>
          <ul className="nav-links">{links.map((l) => <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>)}</ul>
          <a className="btn btn--sm btn--ink nav-cta" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar avaliação <Arrow /></a>
          <button className="menu-btn" aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Menu'}</button>
        </nav>
      </header>
      <div id="mmenu" className="mmenu" hidden={!open}>
        <ul>{links.map((l) => <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>)}</ul>
        <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar avaliação <Arrow /></a>
      </div>
    </>
  );
}

export function PreviewBadge() {
  if (!preview.enabled) return null;
  const href = preview.whatsapp
    ? `https://wa.me/${preview.whatsapp}?text=${encodeURIComponent(`Olá! Vi a prévia do site da ${site.name} e tenho interesse.`)}`
    : '#contato';
  return (
    <div className="preview-badge" role="note">
      <span className="preview-dot" aria-hidden="true" />
      <span>Prévia feita para você · {preview.agency}</span>
      <a href={href} target={preview.whatsapp ? '_blank' : undefined} rel="noopener noreferrer">Quero este site</a>
    </div>
  );
}

export function FloatCta() {
  return <a className="float-cta" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar <Arrow /></a>;
}
