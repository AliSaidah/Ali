import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../lib/motion';
import { site, hours, network, photos, natal, faq, bookHref } from '../content';
import { Logo, Arrow, WhatsIcon, InstaIcon } from './Brand';

const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/* ───────────────────────── Natal: o feixe desce sobre a arte e a revela ───────────────────────── */

export function Natal() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const frame = ref.current!.querySelector<HTMLElement>('.natal-frame')!;
    const img = frame.querySelector('img');
    const beam = frame.querySelector<HTMLElement>('.natal-beam')!;
    if (touch) {
      // No toque: subida + opacidade, sem clip-path.
      gsap.from(frame, { autoAlpha: 0, y: 40, duration: 1.2, ease: 'expo.out', clearProps: 'all',
        scrollTrigger: { trigger: frame, start: 'top 85%', once: true } });
      return;
    }
    const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 72%', once: true } });
    tl.set(beam, { autoAlpha: 1 })
      .fromTo(frame, { clipPath: 'inset(0 0 100% 0 round 28px)' }, { clipPath: 'inset(0 0 0% 0 round 28px)', duration: 1.6, ease: 'power1.inOut', clearProps: 'clipPath' }, 0)
      .fromTo(beam, { y: 0 }, { y: () => frame.offsetHeight, duration: 1.6, ease: 'power1.inOut' }, 0)
      .to(beam, { autoAlpha: 0, duration: 0.5 })
      .from(img, { scale: 1.12, duration: 2.2, ease: 'expo.out', clearProps: 'transform' }, 0);
  }, { scope: ref });

  if (!natal.enabled) return null;
  return (
    <section ref={ref} id="natal" className="natal">
      <figure className="natal-fig">
        <div className="natal-frame">
          <img src={photos.natal.src} alt={photos.natal.alt} width={1088} height={1344} loading="lazy" decoding="async" />
          <span className="natal-beam" aria-hidden="true"><i /></span>
        </div>
        <figcaption>Painel de Natal da Laser Dream · dezembro de 2026</figcaption>
      </figure>
      <div className="natal-copy">
        <p className="kicker rv">Natal na Laser Dream</p>
        <h2 className="h2 rv">
          {natal.title.map((l, i) => (i === natal.title.length - 1 ? <b key={l}>{l}</b> : <span key={l} className="natal-l">{l}</span>))}
        </h2>
        <p className="natal-text rv">{natal.text}</p>
        <a className="btn btn--ink rv" href={natal.href} target="_blank" rel="noopener noreferrer">
          <WhatsIcon className="btn-ico" /> Perguntar sobre o Natal
        </a>
      </div>
    </section>
  );
}

/* ───────────────────────── A unidade: bloco amarelo com os números da rede ───────────────────────── */

export function Unit() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const onSun = ScrollTrigger.create({
      trigger: ref.current, start: 'top 85%', end: 'bottom 85%',
      toggleClass: { targets: document.documentElement, className: 'on-sun' },
    });
    if (reducedMotion) return () => onSun.kill();
    const cols = gsap.utils.toArray<HTMLElement>('.fact', ref.current);
    gsap.set(cols.map((c) => c.querySelector('.fact-rule')), { scaleX: 0 });
    gsap.set(cols.map((c) => c.querySelector('.fact-v > span')), { yPercent: 105 });
    gsap.set(cols.map((c) => c.querySelector('.fact-l')), { autoAlpha: 0, y: 12 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.facts', start: 'top 78%', once: true } });
    cols.forEach((c, i) => {
      const at = i * 0.18;
      tl.to(c.querySelector('.fact-rule'), { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, at)
        .to(c.querySelector('.fact-v > span'), { yPercent: 0, duration: 1.2, ease: 'expo.out', clearProps: 'transform' }, at + 0.35)
        .to(c.querySelector('.fact-l'), { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', clearProps: 'transform' }, at + 0.55);
    });
    return () => onSun.kill();
  }, { scope: ref });

  return (
    <section ref={ref} id="unidade" className="unit">
      <div className="unit-head">
        <p className="kicker kicker--ink rv">A unidade de {site.city}</p>
        <h2 className="h2 rv">Rede nacional, <b>atendimento próximo.</b></h2>
      </div>

      <ul className="facts" aria-label="A rede Laser Dream em números">
        {network.map((f) => (
          <li key={f.value} className="fact">
            <span className="fact-rule" aria-hidden="true" />
            <span className="fact-v"><span>{f.value}</span></span>
            <span className="fact-l">{f.label}</span>
          </li>
        ))}
      </ul>
      <p className="facts-note rv">Números da rede Laser Dream.</p>

      <div className="unit-body">
        <blockquote className="unit-quote rv">
          <p>“Alta tecnologia com o melhor preço do Brasil.”</p>
          <cite>O lema da rede, agora com endereço no Centro de {site.city}.</cite>
        </blockquote>
        <dl className="unit-list">
          <div className="rv"><dt>Endereço</dt><dd>{site.address}, {site.district}</dd></div>
          <div className="rv"><dt>No Google</dt><dd>Nota {site.rating.value} · {site.rating.count} avaliações</dd></div>
          <div className="rv"><dt>Instagram</dt><dd><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></dd></div>
          <div className="rv"><dt>Agendamento</dt><dd><a href={bookHref} target="_blank" rel="noopener noreferrer">Direto pelo WhatsApp</a></dd></div>
        </dl>
      </div>
    </section>
  );
}

/* ───────────────────────── Perguntas: cada cartão abre com uma varredura ───────────────────────── */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="perguntas" className="faq">
      <div className="faq-head">
        <p className="kicker rv">Perguntas frequentes</p>
        <h2 className="h2 rv">Antes da <b>primeira sessão.</b></h2>
        <p className="faq-intro rv">Respostas gerais. Na avaliação, a equipe da unidade explica o que vale para a sua pele e para cada área.</p>
      </div>
      <ul className="faq-grid">
        {faq.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.q} className={`faq-card rv${on ? ' is-open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? null : i)}>
                  <span className="faq-n">0{i + 1}</span>
                  <span className="faq-q">{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`} className="faq-a" role="region">
                <div><p>{f.a}</p></div>
              </div>
              <span className="faq-scan" aria-hidden="true"><i /></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────────────────────── Contato: a mira do laser marca o endereço ───────────────────────── */

export function Contact() {
  const [map, setMap] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.contact-map', start: 'top 75%', once: true } });
    tl.from('.cross--h', { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'power2.inOut' })
      .from('.cross--v', { scaleY: 0, transformOrigin: 'center top', duration: 1.1, ease: 'power2.inOut' }, 0.35)
      .from('.cross-dot', { scale: 0, autoAlpha: 0, duration: 0.8, ease: 'back.out(2.2)' }, 1.15)
      .from('.map-label > *', { autoAlpha: 0, y: 16, duration: 0.9, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }, 1.1);
  }, { scope: ref });

  return (
    <section ref={ref} id="contato" className="contact" data-nav="dark">
      <div className="contact-main">
        <p className="kicker rv">Contato</p>
        <h2 className="h2 rv">Agende sua <b>avaliação.</b></h2>
        <p className="contact-lead rv">Chame no WhatsApp, diga quais áreas você quer tratar e escolha o melhor horário.</p>
        <a className="btn btn--gold btn--big rv" href={bookHref} target="_blank" rel="noopener noreferrer">
          <WhatsIcon className="btn-ico" /> {site.phone} <Arrow />
        </a>
      </div>

      <div className="contact-info">
        <div className="ci rv">
          <p className="ci-k">Endereço</p>
          <p>{site.address} · {site.district}<br />{site.city}, {site.state} · CEP {site.cep}</p>
          <a className="link-line link-line--light" href={site.maps} target="_blank" rel="noopener noreferrer">Como chegar</a>
        </div>
        <div className="ci rv">
          <p className="ci-k">Horário</p>
          <ul className="ci-hours">
            {hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}
          </ul>
        </div>
        <div className="ci rv">
          <p className="ci-k">Redes</p>
          <a className="ci-insta" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
            <InstaIcon className="ci-ico" /> {site.instagram.handle}
          </a>
        </div>
      </div>

      <div className="contact-map rv">
        {map ? (
          <iframe title={`Mapa: ${site.addressFull}`} src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <div className="map-card">
            <span className="cross cross--h" aria-hidden="true"><i /></span>
            <span className="cross cross--v" aria-hidden="true"><i /></span>
            <span className="cross-dot" aria-hidden="true" />
            <div className="map-label">
              <p className="map-street">{site.address}</p>
              <p className="map-city">{site.district} · {site.city}</p>
              <button type="button" className="btn btn--line-light" onClick={() => setMap(true)}>Ver o mapa aqui</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" data-nav="dark">
      <div className="footer-top">
        <Logo className="footer-logo" />
        <p className="footer-unit">Unidade {site.city}</p>
      </div>
      <div className="footer-grid">
        <p>{site.addressFull}<br />CEP {site.cep}</p>
        <p><a href={bookHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a><br /><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></p>
        <p>Unidade franqueada da rede Laser Dream.<br /><a href={site.network} target="_blank" rel="noopener noreferrer">laserdream.com.br</a></p>
      </div>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {site.technician && <p>Responsável técnico: {site.technician}</p>}
        <p>Os resultados variam de pessoa para pessoa. Avaliação antes do tratamento.</p>
      </div>
    </footer>
  );
}
