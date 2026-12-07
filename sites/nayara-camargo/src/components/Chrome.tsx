import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, preview, bookHref } from '../content';
import { Monogram, Arrow, WhatsIcon } from './Brand';

const links = [
  { href: '#cuidados', label: 'Cuidados' },
  { href: '#metodo', label: 'Método' },
  { href: '#dra-nayara', label: 'Dra. Nayara' },
  { href: '#perguntas', label: 'Perguntas' },
  { href: '#contato', label: 'Contato' },
];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    if (!reducedMotion) gsap.from('.nav > *', { autoAlpha: 0, y: -10, duration: 1.1, ease: 'power3.out', stagger: 0.07, delay: 0.2 });
    const st = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (s) => ref.current?.classList.toggle('is-solid', s.scroll() > 30),
    });
    return () => st.kill();
  }, { scope: ref });

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useGSAP(() => {
    if (!open || reducedMotion) return;
    gsap.from('.menu li', { y: 28, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05, delay: 0.1 });
  }, { dependencies: [open] });

  const go = (e: React.MouseEvent, href: string) => { e.preventDefault(); setOpen(false); scrollToTarget(href); };

  return (
    <header ref={ref} className="nav-wrap">
      <nav className="nav" aria-label="Principal">
        <a href="#inicio" className="nav-brand" onClick={(e) => go(e, '#inicio')} aria-label={`${site.doctor} · início`}>
          <Monogram />
          <span className="nav-name">Nayara <em>Camargo</em></span>
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>
          ))}
        </ul>
        <a className="nav-cta" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar avaliação</a>
        <button className="nav-burger" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <i /><i />
        </button>
      </nav>
      <div id="menu" className="menu" hidden={!open}>
        <ul>
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => go(e, l.href)}><span>0{i + 1}</span>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon className="btn-ico" /> Agendar no WhatsApp</a>
        <p className="menu-foot">{site.addressFull}<br />{site.hours}</p>
      </div>
    </header>
  );
}

export function PreviewBadge() {
  if (!preview.enabled) return null;
  const href = `https://wa.me/${preview.whatsapp}?text=${encodeURIComponent(`Olá! Vi a prévia do site da ${site.doctor} (${site.clinic}) e tenho interesse.`)}`;
  return (
    <div className="preview-badge" role="note">
      <span className="preview-dot" aria-hidden="true" />
      <span className="preview-text">Prévia feita para você · {preview.agency}</span>
      <a href={href} target="_blank" rel="noopener noreferrer">Quero este site</a>
    </div>
  );
}

export function FloatCta() {
  return (
    <a className="float-cta" href={bookHref} target="_blank" rel="noopener noreferrer" aria-label="Agendar avaliação pelo WhatsApp">
      <WhatsIcon className="float-ico" /> Agendar <Arrow />
    </a>
  );
}
