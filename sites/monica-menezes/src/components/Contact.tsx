import { useRef, useState } from 'react';
import { site, faq, bookHref, mapsHref, mapsEmbed } from '../content';
import { useGSAP, gsap, reducedMotion } from '../lib/motion';
import { revealIn } from '../lib/reveal';
import { Logo, Sparkle, Arrow } from './Brand';

// Perguntas frequentes em formato de entrevista (P. / R.), todas abertas: boas para o Google e para IA.
export function Faq() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    revealIn(root.current!);
    if (reducedMotion) return;
    gsap.fromTo('.qa', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, clearProps: 'transform', scrollTrigger: { trigger: '.qa-list', start: 'top 85%', once: true } });
  }, { scope: root });
  return (
    <section ref={root} className="faq" id="duvidas" aria-labelledby="duvidas-t">
      <div className="wrap faq-grid">
        <header className="faq-head">
          <p className="kicker" data-reveal>Dúvidas</p>
          <h2 id="duvidas-t" className="h2" data-split>Perguntas <em>frequentes</em></h2>
          <p className="lede" data-reveal>Não achou a sua? Pergunte direto para a Mônica.</p>
          <a className="link-line" href={bookHref} target="_blank" rel="noopener noreferrer" data-reveal>Perguntar no WhatsApp <Arrow /></a>
        </header>
        <dl className="qa-list">
          {faq.map((f) => (
            <div key={f.q} className="qa">
              <dt><span className="qa-tag" aria-hidden="true">P.</span>{f.q}</dt>
              <dd><span className="qa-tag" aria-hidden="true">R.</span>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [map, setMap] = useState(false);
  useGSAP(() => {
    revealIn(root.current!);
    // o mapa só carrega quando chega perto da tela
    gsap.timeline({ scrollTrigger: { trigger: '.contact-map', start: 'top 140%', once: true, onEnter: () => setMap(true) } });
  }, { scope: root });
  return (
    <section ref={root} className="contact" id="contato" aria-labelledby="contato-t">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="kicker" data-reveal>Contato</p>
          <h2 id="contato-t" className="h2" data-split>Agende a sua <em>avaliação.</em></h2>
          <a className="contact-phone" href={bookHref} target="_blank" rel="noopener noreferrer" data-reveal>
            <span className="contact-label">WhatsApp</span>
            <span className="contact-big">{site.phone}<Arrow /></span>
          </a>
          <div className="contact-rows" data-reveal>
            <div className="crow">
              <span className="contact-label">Endereço</span>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer">{site.address.street}<br />{site.address.city} · {site.address.state} · CEP {site.address.zip}</a>
            </div>
            <div className="crow">
              <span className="contact-label">Horário</span>
              <ul className="hours">{site.hours.map((h) => <li key={h.days}><span>{h.days}</span><span>{h.time}</span></li>)}</ul>
            </div>
            <div className="crow">
              <span className="contact-label">Instagram</span>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a>
            </div>
          </div>
        </div>
        <div className="contact-map" data-reveal>
          {map ? (
            <iframe title={`Mapa: ${site.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : <div className="map-ph" aria-hidden="true" />}
          <a className="btn btn--ink btn--sm map-btn" href={mapsHref} target="_blank" rel="noopener noreferrer">Como chegar <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <Logo tone="light" />
        <p className="footer-quote">“{site.quote}” <Sparkle /></p>
        <div className="footer-meta">
          <p>{site.address.street} · {site.address.city} · {site.address.state}</p>
          <p><a href={bookHref} target="_blank" rel="noopener noreferrer">{site.phone}</a> · <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></p>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
