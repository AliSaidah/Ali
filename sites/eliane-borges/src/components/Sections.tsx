import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, cares, team, faq, contact, contactAbout } from '../content';
import { Mirror } from './Mirror';
import { Monogram, Arrow, WhatsIcon } from './Monogram';

const links = [
  { href: '#cuidados', label: 'Cuidados' },
  { href: '#equipe', label: 'Quem cuida' },
  { href: '#endereco', label: 'Endereço' },
  { href: '#duvidas', label: 'Dúvidas' },
];

/* ---------- Navegação ---------- */
export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => ref.current?.classList.toggle('is-solid', s.scroll() > 40) });
    return () => st.kill();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => { e.preventDefault(); setOpen(false); scrollToTarget(href); };

  return (
    <header ref={ref} className="nav-wrap">
      <nav className="nav" aria-label="Principal">
        <a href="#inicio" className="brand" onClick={(e) => go(e, '#inicio')} aria-label="Eliane Borges, página inicial">
          <Monogram className="brand-eb" />
          <span className="brand-name">
            <b>Eliane Borges</b>
            <small>Clínica de Estética e Beleza</small>
          </span>
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>
          ))}
        </ul>
        <a className="nav-cta" href={contact.href} target="_blank" rel="noopener noreferrer">Agendar <Arrow /></a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span>{open ? 'Fechar' : 'Menu'}</span>
        </button>
      </nav>
      <div id="menu" className="menu" hidden={!open}>
        <ul>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>
          ))}
        </ul>
        <a href={contact.href} target="_blank" rel="noopener noreferrer" className="btn btn--solid"><WhatsIcon /> {contact.label}</a>
      </div>
    </header>
  );
}

/* ---------- Topo: "Sinta sua auto[espelho]estima lá em cima." ---------- */
export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!ready || reducedMotion) return;
    const up = SplitText.create('.ht-up', { type: 'chars', charsClass: 'up-char' });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.mirror', { scale: 0.92, autoAlpha: 0, duration: 1.6 }, 0)
      .from('.ht-pre .ht-in', { yPercent: 110, duration: 1.3 }, 0.25)
      .from('.ht-auto .ht-in', { xPercent: 40, autoAlpha: 0, duration: 1.6 }, 0.45)
      .from('.ht-estima .ht-in', { xPercent: -40, autoAlpha: 0, duration: 1.6 }, 0.45)
      // "lá em cima" sobe, letra por letra, como se flutuasse
      .from(up.chars, { y: 70, autoAlpha: 0, rotate: () => gsap.utils.random(-14, 14), duration: 1.4, ease: 'back.out(2.2)', stagger: { each: 0.05, from: 'random' } }, 2.1)
      .from('.hero-foot > *', { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 2.4)
      .from('.hero-scroll', { autoAlpha: 0, duration: 1 }, 3);

    // Ao rolar, "lá em cima" continua subindo, mais rápido que o resto.
    gsap.to('.ht-up', { yPercent: -120, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.mirror', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
  }, { dependencies: [ready], scope: ref });

  return (
    <section ref={ref} className="hero" id="inicio">
      <h1 className="sr-only">Sinta sua autoestima lá em cima. Eliane Borges, clínica de estética e beleza em São José do Rio Preto.</h1>
      <div className="hero-stage" aria-hidden="true">
        <span className="ht ht-pre"><span className="ht-in">Sinta sua</span></span>
        <span className="ht ht-auto"><span className="ht-in">auto</span></span>
        <Mirror src={site.photos.mirror} fog={site.photos.mirrorFog} alt="" play={ready} />
        <span className="ht ht-estima"><span className="ht-in">estima</span></span>
        <span className="ht ht-up">lá em cima.</span>
      </div>
      <div className="hero-foot">
        <p className="hero-lead">
          Clínica de estética e beleza no {site.neighborhood}, em {site.city}. Rosto, corpo, mãos e cabelo, num só endereço.
        </p>
        <div className="hero-actions">
          <a className="btn btn--solid" href={contact.href} target="_blank" rel="noopener noreferrer"><WhatsIcon /> {contact.label}</a>
          <a className="btn btn--line" href="#cuidados" onClick={(e) => { e.preventDefault(); scrollToTarget('#cuidados'); }}>Ver os cuidados <Arrow /></a>
        </div>
      </div>
      <p className="hero-scroll caps" aria-hidden="true"><span /> <em className="hint-mouse">Passe o mouse no espelho</em><em className="hint-touch">Role para conhecer</em></p>
    </section>
  );
}

/* ---------- A clínica ---------- */
export function About() {
  return (
    <section className="about" id="clinica">
      <p className="caps label" data-up>A clínica</p>
      <p className="about-big" data-lines>
        Um espaço pensado para você se sentir <em>cuidada</em> do início ao fim.
      </p>
      <div className="about-row">
        <p data-up>{site.about}</p>
        <ul className="about-facts" data-up>
          <li><span className="caps">Estética</span>facial e corporal</li>
          <li><span className="caps">Beleza</span>unhas e cabelo</li>
          <li><span className="caps">Agenda</span>terça a sábado, 8h às 18h</li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- Cuidados: palavra grande que troca, com reflexo, enquanto a lista rola ---------- */
export function Cares() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const blocks = gsap.utils.toArray<HTMLElement>('.care');
    blocks.forEach((b, i) => {
      ScrollTrigger.create({ trigger: b, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) });
    });
  }, { scope: ref });

  const word = (reflect = false) => (
    <span className={`cares-words${reflect ? ' is-reflect' : ''}`} aria-hidden="true">
      {cares.map((c, i) => (
        <span key={c.key} className="cares-word" style={{ transform: `translateY(${(i - active) * 105}%)`, opacity: i === active ? 1 : 0 }}>
          {c.word}
        </span>
      ))}
    </span>
  );

  return (
    <section ref={ref} className="cares" id="cuidados">
      <div className="cares-side">
        <p className="caps label">Cuidados<span className="cares-count"> · {String(active + 1).padStart(2, '0')} de {String(cares.length).padStart(2, '0')}</span></p>
        <h2 className="sr-only">Cuidados da clínica Eliane Borges</h2>
        <div className="cares-mirror">
          {word()}
          {word(true)}
        </div>
        <ol className="cares-index">
          {cares.map((c, i) => (
            <li key={c.key} className={i === active ? 'is-on' : ''}>
              <a href={`#${c.key}`} onClick={(e) => { e.preventDefault(); scrollToTarget(`#${c.key}`); }}>
                <span>{String(i + 1).padStart(2, '0')}</span>{c.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="cares-list">
        {cares.map((c, i) => (
          <article key={c.key} id={c.key} className="care">
            <p className="caps care-num">{String(i + 1).padStart(2, '0')}</p>
            <h3 data-lines>{c.title}</h3>
            <p className="care-text" data-up>{c.text}</p>
            <ul className="care-items">
              {c.items.map((it) => (
                <li key={it.name} data-up>
                  <span className="care-name">{it.name}</span>
                  {it.detail && <span className="care-detail">{it.detail}</span>}
                </li>
              ))}
            </ul>
            {c.who && <p className="care-who" data-up>{c.who}</p>}
            {c.note && <p className="care-note" data-up>{c.note}</p>}
            <a className="link" href={contactAbout(c.title.toLowerCase())} target="_blank" rel="noopener noreferrer" data-up>
              Quero saber sobre {c.title.toLowerCase()} <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Quem cuida ---------- */
export function Team() {
  return (
    <section className="team" id="equipe">
      <div className="team-head">
        <p className="caps label" data-up>Quem cuida</p>
        <h2 data-lines>Mãos que <em>conhecem</em> você pelo nome.</h2>
      </div>
      <div className="team-grid">
        {team.map((p, i) => (
          <figure key={p.name} className={`person person--${i}`}>
            <div className="person-photo" data-photo>
              <img src={p.photo} alt={p.alt} loading="lazy" />
            </div>
            <figcaption>
              <p className="caps" data-up>{p.role}</p>
              <h3 data-up>{p.name}</h3>
              {p.registry && <p className="person-reg" data-up>{p.registry}</p>}
              <p className="person-text" data-up>{p.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Endereço ---------- */
export function Place() {
  const ref = useRef<HTMLElement>(null);
  const [map, setMap] = useState(false);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.place-pp', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.place-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
    ScrollTrigger.create({ trigger: '.place-info', start: 'top 120%', once: true, onEnter: () => setMap(true) });
  }, { scope: ref });

  const a = site.address;
  return (
    <section ref={ref} className="place" id="endereco">
      <div className="place-head">
        <p className="caps label" data-up>Endereço</p>
        <h2 data-lines>Procure o <em>prédio rosa</em> do Jardim Pinheiros.</h2>
      </div>
      <div className="place-photo" data-photo>
        <div className="place-pp">
          <img src={site.photos.facade} alt="Fachada rosa da clínica Eliane Borges, com flores na entrada e a placa Clínica de Estética e Beleza" loading="lazy" />
        </div>
      </div>
      <div className="place-info">
        <dl className="place-dl">
          <div data-up>
            <dt className="caps">Onde</dt>
            <dd>{a.street}<br />{a.neighborhood} · {a.city}, {a.state}</dd>
            <dd><a className="link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Abrir no Google Maps <Arrow /></a></dd>
          </div>
          <div data-up>
            <dt className="caps">Quando</dt>
            {site.hours.map((h) => <dd key={h.days}>{h.days}<br />{h.time}</dd>)}
            <dd className="muted">{site.hoursNote}</dd>
          </div>
          <div data-up>
            <dt className="caps">Contato</dt>
            <dd><a href={contact.href} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></dd>
            <dd><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {site.instagram.handle}</a></dd>
          </div>
        </dl>
        <div className="place-map">
          {map && (
            <iframe title="Mapa: clínica Eliane Borges no Jardim Pinheiros, São José do Rio Preto" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Perguntas frequentes ---------- */
export function Faq() {
  return (
    <section className="faq" id="duvidas">
      <div className="faq-head">
        <p className="caps label" data-up>Dúvidas</p>
        <h2 data-lines>Antes de <em>agendar</em>.</h2>
      </div>
      <dl className="faq-list">
        {faq.map((f) => (
          <div key={f.q} className="faq-item" data-up>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Fechamento + rodapé ---------- */
export function Closing() {
  return (
    <footer className="closing" id="contato">
      <div className="closing-main">
        <Monogram className="closing-eb" />
        <p className="closing-big" data-lines>Reserve um tempo <em>para você</em>.</p>
        <p className="closing-sub" data-up>Conte qual cuidado você procura. A equipe responde com os horários livres.</p>
        <div className="closing-actions" data-up>
          <a className="btn btn--light" href={contact.href} target="_blank" rel="noopener noreferrer"><WhatsIcon /> {contact.label}</a>
          <a className="btn btn--ghost" href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a>
        </div>
      </div>
      <div className="foot">
        <p>
          <b>{site.name}</b> · {site.kind}<br />
          {site.address.street} · {site.address.neighborhood} · {site.address.city}, {site.address.state}
        </p>
        <p>
          {site.hours[0].days}, {site.hours[0].time}<br />
          WhatsApp {site.phone}
        </p>
        <p>
          Responsável: {team[0].name}{team[0].registry ? ` · ${team[0].registry}` : ''}<br />
          <span className="muted">Procedimentos somente após avaliação.</span>
        </p>
      </div>
    </footer>
  );
}

/* ---------- Revelações na rolagem (todas tocam sozinhas ao entrar) ---------- */
export function useReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
        gsap.from(split.lines, {
          yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-up]').forEach((el) => {
        gsap.from(el, { y: 28, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
      // Fotos entram como um espelho que desembaça: sobem e perdem a escala.
      gsap.utils.toArray<HTMLElement>('[data-photo]').forEach((el) => {
        gsap.from(el, { clipPath: 'inset(18% 10% 18% 10% round 999px)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        gsap.from(el.querySelector('img'), { scale: 1.25, duration: 1.8, ease: 'expo.out', clearProps: 'scale', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); ctx.revert(); };
  }, [enabled]);
}
