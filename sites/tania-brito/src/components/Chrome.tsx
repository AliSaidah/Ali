import { useEffect, useRef, useState } from 'react';
import { business, preview, bookHref, wa } from '../content';
import { gsap, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';
import { Wordmark, Monogram, WhatsIcon, Arrow } from './Brand';
import { mapsHref } from '../business';

const links = [
  { href: '#rituais', label: 'Cuidados' },
  { href: '#porcelana', label: 'Pele de Porcelana' },
  { href: '#dayspa', label: 'Day Spa' },
  { href: '#clube', label: 'Clube' },
  { href: '#presente', label: 'Vale-presente' },
  { href: '#contato', label: 'Contato' },
];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => ref.current?.classList.toggle('is-solid', window.scrollY > 30);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); }, [open]);
  useGSAP(() => {
    if (!open || reducedMotion) return;
    gsap.fromTo('.mmenu li', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05 });
  }, { dependencies: [open] });
  const go = (e: React.MouseEvent, h: string) => { e.preventDefault(); setOpen(false); scrollToTarget(h); };
  return (
    <>
      <header ref={ref} className="nav-wrap">
        <nav className="nav wrap" aria-label="Principal">
          <a href="#inicio" className="nav-logo" onClick={(e) => go(e, '#inicio')} aria-label={`${business.name}, início`}>
            <Monogram className="nav-mono" /><Wordmark />
          </a>
          <ul className="nav-links">{links.map((l) => <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>)}</ul>
          <a className="btn btn--sm btn--ink nav-cta" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar</a>
          <button className="menu-btn" aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen(!open)}>
            <span className="menu-lines" aria-hidden="true" /><span>{open ? 'Fechar' : 'Menu'}</span>
          </button>
        </nav>
      </header>
      <div id="mmenu" className="mmenu" hidden={!open}>
        <ul>{links.map((l, i) => <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}><small>{String(i + 1).padStart(2, '0')}</small>{l.label}</a></li>)}</ul>
        <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon /> Agendar pelo WhatsApp</a>
      </div>
    </>
  );
}

export function PreviewBadge() {
  if (!preview.enabled) return null;
  const href = preview.whatsapp
    ? `https://wa.me/${preview.whatsapp}?text=${encodeURIComponent(`Olá! Vi a prévia do site da ${business.name} e quero este site.`)}`
    : undefined;
  return (
    <div className="preview-badge" role="note">
      <span className="preview-dot" aria-hidden="true" />
      <span className="preview-text">Prévia feita para você · {preview.agency}</span>
      {href ? <a href={href} target="_blank" rel="noopener noreferrer">Quero este site</a> : <span className="preview-demo">Demonstração</span>}
    </div>
  );
}

export function FloatCta() {
  return <a className="float-cta" href={bookHref} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp"><WhatsIcon /><span>Agendar</span></a>;
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Monogram className="footer-mono" />
          <Wordmark className="wordmark--light" />
          <p>Beleza que cuida, que respeita e que valoriza você de verdade.</p>
        </div>
        <address className="footer-col">
          <span className="footer-h">Clínica</span>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer">{business.street}<br />{business.neighborhood}, {business.city} · {business.state}</a>
        </address>
        <div className="footer-col">
          <span className="footer-h">Horário</span>
          {business.hours.map((h) => <span key={h.label}>{h.label}: {h.open.slice(0, 2).replace(/^0/, '')}h–{h.close.slice(0, 2)}h</span>)}
          <span>{business.closedLabel}: fechado</span>
        </div>
        <div className="footer-col">
          <span className="footer-h">Contato</span>
          <a href={wa(`Olá! Vi o site da ${business.name}.`)} target="_blank" rel="noopener noreferrer">WhatsApp {business.phoneDisplay}</a>
          <a href={business.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {business.instagram.handle}</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {year} {business.legalName}</span>
        <span>Atendimento com avaliação individual. Resultados variam de pessoa para pessoa.</span>
        <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToTarget('#inicio'); }}>Voltar ao topo <Arrow /></a>
      </div>
    </footer>
  );
}
