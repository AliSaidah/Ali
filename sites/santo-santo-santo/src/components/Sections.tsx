import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, benefits, bestSellers, christmas, collections, quickLinks, brl, installments, contactHref, type Product } from '../content';
import { Seal, SealPhoto, Arrow, Icon, Logo } from './Brand';

/* ---------- Topo: o lacre carimba a página ---------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    const tl = gsap.timeline({ delay: 0.1 });
    tl.fromTo('.hero-line .w', { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.3, stagger: 0.14, ease: 'expo.out' }, 0)
      .fromTo('.hero-photo', { autoAlpha: 0, scale: 1.18, rotate: -7 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4, ease: 'expo.out' }, 0.25)
      .fromTo('.hero-stamp', { autoAlpha: 0, scale: 2.2, y: -40, rotate: -30 }, { autoAlpha: 1, scale: 1, y: 0, rotate: 0, duration: 0.7, ease: 'power4.in' }, 0.75)
      .fromTo('.hero-ring', { autoAlpha: 0.9, scale: 0.6 }, { autoAlpha: 0, scale: 1.6, duration: 1.1, ease: 'power2.out' }, 1.42)
      .fromTo('.hero-stamp', { scaleY: 0.86, scaleX: 1.08 }, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 1.42)
      .fromTo('.hero [data-in]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, 0.7);
  }, { scope: ref });

  return (
    <section ref={ref} className="hero" id="inicio">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="eyebrow" data-in>{site.tagline} · há {site.years} anos</p>
          <h1 className="hero-title">
            <span className="sr-only">Santo Santo Santo: presentes com fé, terços, pulseiras, colares e presépios</span>
            <span aria-hidden="true">
              {['Santo,', 'Santo,', 'Santo.'].map((w, i) => (
                <span key={i} className={`hero-line hero-line--${i}`}><span className="w">{w}</span></span>
              ))}
            </span>
          </h1>
          <p className="hero-lead" data-in>Terços, pulseiras, colares, imagens e presépios para presentear quem você ama e levar a fé sempre com você.</p>
          <div className="hero-actions" data-in>
            <a className="btn btn--gold" href={site.store} target="_blank" rel="noopener noreferrer">Comprar na loja <Arrow /></a>
            <a className="link-under" href="#favoritos" onClick={(e) => { e.preventDefault(); scrollToTarget('#favoritos'); }}>Ver os favoritos <Arrow dir="down" /></a>
          </div>
        </div>
        <div className="hero-media">
          <SealPhoto className="hero-photo" src="/fotos/terco-do-casal" sizes="1024" alt="Mãos segurando dois terços de madeira com medalhas, o Terço do Casal" />
          <span className="hero-ring" aria-hidden="true" />
          <Seal className="hero-stamp" />
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="benefits" aria-label="Vantagens de comprar na loja">
      <ul className="wrap benefits-grid">
        {benefits.map((b) => (
          <li key={b.title} data-reveal><Icon name={b.icon} /><div><h2>{b.title}</h2><p>{b.text}</p></div></li>
        ))}
      </ul>
    </section>
  );
}

function ProductCard({ p, dark = false }: { p: Product; dark?: boolean }) {
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return (
    <article className={`pcard${dark ? ' pcard--dark' : ''}`}>
      <a href={p.href} target="_blank" rel="noopener noreferrer" className="pcard-link">
        <div className="pcard-img">
          <img src={`${p.photo}-600.webp`} srcSet={`${p.photo}-600.webp 600w, ${p.photo}-1024.webp 1024w`} sizes="(max-width: 600px) 78vw, 320px" width={600} height={600} alt={p.alt} loading="lazy" decoding="async" />
          {off > 0 && <span className="pcard-off">-{off}%</span>}
        </div>
        <h3 className="pcard-name">{p.name}</h3>
        <p className="pcard-price">
          {p.was && <s>{brl(p.was)}</s>} <strong>{brl(p.price)}</strong>
        </p>
        {installments(p.price) && <p className="pcard-inst">{installments(p.price)}</p>}
        <span className="pcard-cta">Comprar <Arrow /></span>
      </a>
    </article>
  );
}

/* ---------- Os favoritos: prateleira que desliza ---------- */
export function BestSellers() {
  const shelf = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => shelf.current?.scrollBy({ left: dir * Math.min(shelf.current.clientWidth * 0.8, 680), behavior: reducedMotion ? 'auto' : 'smooth' });
  return (
    <section className="favs" id="favoritos" aria-labelledby="favs-t">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow eyebrow--dark" data-reveal>Os mais vendidos</p>
            <h2 id="favs-t" className="h2" data-split>Os <em>favoritos</em> da casa</h2>
          </div>
          <div className="shelf-ctrl" data-reveal>
            <button type="button" aria-label="Ver anteriores" onClick={() => move(-1)}><Arrow dir="left" /></button>
            <button type="button" aria-label="Ver próximos" onClick={() => move(1)}><Arrow dir="right" /></button>
            <a className="link-under" href={`${site.store}/mais-vendidos/`} target="_blank" rel="noopener noreferrer">Ver todos <Arrow /></a>
          </div>
        </div>
      </div>
      <div ref={shelf} className="shelf" tabIndex={0} aria-label="Produtos mais vendidos (role para o lado)">
        {bestSellers.map((p) => <ProductCard key={p.name} p={p} />)}
      </div>
    </section>
  );
}

/* ---------- Coleções em formato de lacre ---------- */
export function Collections() {
  return (
    <section className="cols" id="colecoes" aria-labelledby="cols-t">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow eyebrow--dark" data-reveal>Coleções</p>
            <h2 id="cols-t" className="h2" data-split>Um presente para cada <em>devoção</em></h2>
          </div>
        </div>
        <ul className="cols-grid">
          {collections.map((c, i) => (
            <li key={c.title} className="col" data-reveal style={{ '--tilt': `${[-4, 3, -2, 4, -3, 2][i]}deg` } as React.CSSProperties}>
              <a href={c.href} target="_blank" rel="noopener noreferrer">
                <SealPhoto src={c.photo} alt="" />
                <span className="col-note">{c.note}</span>
                <span className="col-title">{c.title} <Arrow /></span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="chips" data-reveal>
          {quickLinks.map((q) => <li key={q.label}><a href={q.href} target="_blank" rel="noopener noreferrer">{q.label}</a></li>)}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Natal: presépios com luzinhas ---------- */
const lights = Array.from({ length: 28 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 100, d: (i % 7) * 0.45, s: 3 + (i % 3) * 2 }));
export function Christmas() {
  return (
    <section className="xmas" id="natal" aria-labelledby="xmas-t">
      <div className="xmas-lights" aria-hidden="true">
        {lights.map((l, i) => <i key={i} style={{ left: `${l.x}%`, top: `${l.y}%`, width: l.s, height: l.s, animationDelay: `${l.d}s` }} />)}
      </div>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>Coleção de Natal</p>
            <h2 id="xmas-t" className="h2" data-split>O presépio no <em>centro</em> da casa</h2>
          </div>
          <a className="btn btn--gold" href={`${site.store}/natal/`} target="_blank" rel="noopener noreferrer" data-reveal>Ver toda a coleção <Arrow /></a>
        </div>
        <div className="xmas-grid">
          {christmas.map((p) => <div key={p.name} data-reveal><ProductCard p={p} dark /></div>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- Missão: o texto acende com a rolagem ---------- */
export function Mission() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    const split = SplitText.create('.mission-quote', { type: 'words', aria: 'none' });
    gsap.fromTo(split.words, { opacity: 0.16 }, {
      opacity: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: '.mission-quote', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
    });
    ScrollTrigger.refresh();
  }, { scope: ref });
  return (
    <section ref={ref} className="mission" id="missao" aria-labelledby="mission-t">
      <div className="wrap mission-grid">
        <div className="mission-seal" data-reveal><Seal className="mission-stamp" /></div>
        <div>
          <h2 id="mission-t" className="eyebrow eyebrow--dark">Nossa missão</h2>
          <p className="mission-quote">{site.mission}</p>
          <p className="mission-sign" data-reveal><strong>{site.years} anos</strong> · {site.campaign}</p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-t">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow" data-reveal>Atendimento</p>
          <h2 id="contact-t" className="h2" data-split>Precisa de ajuda para <em>escolher</em>?</h2>
          <p className="lead" data-reveal>A gente ajuda a encontrar o presente certo, tira dúvidas sobre tamanhos, prazos e envio.</p>
        </div>
        <ul className="contact-list" data-reveal>
          <li><a href={contactHref} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{site.phone}</strong><Arrow /></a></li>
          <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>{site.instagram.handle}</strong><Arrow /></a></li>
          <li><a href={site.facebook} target="_blank" rel="noopener noreferrer"><span>Facebook</span><strong>santosantosanto.oficial</strong><Arrow /></a></li>
          <li><a href={`mailto:${site.email}`}><span>E-mail</span><strong>{site.email}</strong><Arrow /></a></li>
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p>{site.tagline}. {site.mission}</p>
        </div>
        <div>
          <h2 className="footer-h">Loja</h2>
          <ul>{quickLinks.map((q) => <li key={q.label}><a href={q.href} target="_blank" rel="noopener noreferrer">{q.label}</a></li>)}</ul>
        </div>
        <div>
          <h2 className="footer-h">Atendimento</h2>
          <ul>
            <li><a href={contactHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© 2026 {site.name}</p>
        <p>Entregamos para todo o Brasil · 3x sem juros</p>
      </div>
    </footer>
  );
}
