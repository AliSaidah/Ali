import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, photos, services, method, feature, about, faq, bookHref, serviceHref } from '../content';
import { Monogram, Arrow, WhatsIcon, Needle, StitchPath, StitchFrame, Seam } from './Brand';

const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/* Título que entra palavra por palavra (sem máscara: no iPhone a máscara corta acentos). */
// keep = true quando o título tem uma costura animada dentro (revert recriaria o SVG e apagaria a linha).
function words(target: Element | string, vars: gsap.TweenVars = {}, keep = false) {
  const split = new SplitText(target, { type: 'words' });
  return gsap.from(split.words, {
    yPercent: 70, autoAlpha: 0, rotate: 3, duration: 1.2, ease: 'expo.out', stagger: 0.045,
    onComplete: () => { if (keep) gsap.set(split.words, { clearProps: 'transform' }); else split.revert(); }, ...vars,
  });
}

function onEnter(trigger: Element | string, fn: () => gsap.core.Animation, start = 'top 78%') {
  const anim = fn();
  anim.pause();
  ScrollTrigger.create({ trigger, start, once: true, onEnter: () => anim.play() });
}

/* ---------- 1. Topo: a pergunta dela + retrato com moldura bordada ---------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
    // Moldura: os quatro lados se costuram em sequência (sentido horário).
    tl.fromTo('.hero .frame-side--t i', { xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: 'none' }, 0.2)
      .fromTo('.hero .frame-side--r i', { yPercent: -101 }, { yPercent: 0, duration: 0.55, ease: 'none' }, '>')
      .fromTo('.hero .frame-side--b i', { xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: 'none' }, '>')
      .fromTo('.hero .frame-side--l i', { yPercent: 101 }, { yPercent: 0, duration: 0.55, ease: 'none' }, '>');
    if (touch) tl.from('.hero-photo', { y: 40, autoAlpha: 0, duration: 1.4 }, 0.1);
    else tl.fromTo('.hero-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.1);
    tl.from('.hero-photo img', { scale: 1.18, duration: 2.4, ease: 'expo.out', clearProps: 'transform' }, 0.3)
      .add(words('.hero-title', { stagger: 0.05, duration: 1.3 }, true), 0.35)
      .from('.hero .kicker > *', { y: 14, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.3)
      .fromTo('.hero-key .stitch-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 1.5)
      .from('.hero-sub, .hero-actions > *', { y: 22, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 1.0)
      .from('.hero-patch', { scale: 0.4, rotate: -60, autoAlpha: 0, duration: 1.4, ease: 'back.out(1.6)' }, 1.6)
      .from('.hero-meta li', { y: 12, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 1.4)
      .from('.hero-figure figcaption', { autoAlpha: 0, x: -10, duration: 0.9 }, 2.0);

    if (!touch) {
      gsap.to('.hero-photo img', {
        yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  }, { scope: ref });

  return (
    <section ref={ref} className="hero" id="inicio">
      <div className="hero-head">
        <p className="kicker"><span>{site.clinic}</span><span>Estética avançada · {site.cityShort}</span></p>
        <h1 className="hero-title">
          <span className="hero-a">Mulher,</span> quando foi a última vez que você se{' '}
          <em className="hero-key">escolheu<StitchPath viewBox="0 0 300 24" d="M4 14 C 60 6, 120 20, 180 12 S 270 8, 296 14" /></em>?
        </h1>
      </div>

      <figure className="hero-figure">
        <div className="hero-pic">
          <StitchFrame />
          <div className="hero-photo">
            <img src={photos.hero.src} alt={photos.hero.alt} width={818} height={1023} fetchPriority="high" />
          </div>
          <Monogram className="hero-patch" />
        </div>
        <figcaption>{site.doctor} · {site.role}</figcaption>
      </figure>

      <div className="hero-foot">
        <p className="hero-sub">
          “{site.motto}” Harmonização facial e corporal com a {site.doctor}, {site.role.toLowerCase()}, em {site.city}.
        </p>
        <div className="hero-actions">
          <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon className="btn-ico" /> Agendar avaliação</a>
          <a className="link" href="#metodo" onClick={(e) => { e.preventDefault(); scrollToTarget('#metodo'); }}>Conhecer o Método Elegante <Arrow /></a>
        </div>
      </div>

      <ul className="hero-meta" aria-label="Informações rápidas">
        <li><span>Onde</span><a href={site.maps} target="_blank" rel="noopener noreferrer">{site.address}</a></li>
        <li><span>Quando</span>{site.hours}</li>
        <li><span>Instagram</span><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></li>
      </ul>
    </section>
  );
}

/* ---------- 2. Manifesto: a frase dela, com a costura sob "sem mudar sua identidade" ---------- */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.manifesto', () => gsap.timeline()
      .add(words('.manifesto-quote', { stagger: 0.035 }, true))
      .fromTo('.manifesto .stitch-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 0.9)
      .from('.manifesto-label > *', { y: 16, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.2), 'top 70%');
  }, { scope: ref });

  return (
    <section ref={ref} className="manifesto" aria-label="A clínica">
      <div className="manifesto-label">
        <Monogram />
        <p>A clínica</p>
      </div>
      <blockquote className="manifesto-quote">
        <p>
          Realço sua beleza{' '}
          <span className="manifesto-key">sem mudar sua identidade.<StitchPath viewBox="0 0 600 20" d="M4 12 L 596 10" /></span>
        </p>
      </blockquote>
      <div className="manifesto-body rv">
        <p>
          A {site.clinicFull} é o consultório da {site.doctor} em {site.city}: harmonização facial e corporal
          com foco em resultados naturais e elegantes, construídos aos poucos.
        </p>
        <p className="manifesto-sign">— {site.doctor}</p>
      </div>
    </section>
  );
}

/* ---------- 3. Cuidados: índice de procedimentos, face e corpo ---------- */
export function Services() {
  const ref = useRef<HTMLElement>(null);
  let n = 0;

  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.services-head', () => words('.services-title', { stagger: 0.06 }));
    gsap.utils.toArray<HTMLElement>('.svc').forEach((row) => {
      onEnter(row, () => gsap.timeline()
        .fromTo(row.querySelector('.seam i'), { xPercent: -101 }, { xPercent: 0, duration: 1.3, ease: 'power3.inOut' })
        .from(row.querySelectorAll('.svc-num, .svc-name, .svc-text, .svc-link'), { y: 24, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.06 }, 0.25), 'top 88%');
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="services" id="cuidados">
      <header className="services-head">
        <p className="kicker"><span>Cuidados</span><span>Face e corpo</span></p>
        <h2 className="services-title">Sete cuidados, <em>um só critério.</em></h2>
        <p className="services-note rv">Toda indicação começa por uma avaliação com a Dra. Nayara. Toque em um cuidado para conversar sobre ele no WhatsApp.</p>
      </header>

      <div className="services-list">
        {services.map((g) => (
          <div className="svc-group" key={g.area}>
            <div className="svc-area rv"><h3>{g.area}</h3><p>{g.note}</p></div>
            <ul>
              {g.items.map((s) => {
                n += 1;
                return (
                  <li className="svc" key={s.name}>
                    <Seam />
                    <a href={serviceHref(s.name)} target="_blank" rel="noopener noreferrer">
                      <span className="svc-num">{String(n).padStart(2, '0')}</span>
                      <span className="svc-name">
                        {s.name}
                        {s.nick && <em>{s.nick}</em>}
                      </span>
                      <span className="svc-text">{s.text}</span>
                      <span className="svc-link">Conversar <Arrow /></span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 4. Método Elegante: a agulha costura as três etapas ---------- */
export function Method() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.method-head', () => gsap.timeline()
      .add(words('.method-title', { stagger: 0.06 }))
      .from('.method-head .kicker > *, .method-lead', { y: 20, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.2));

    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
      const wide = ctx.conditions!.wide;
      const track = ref.current!.querySelector<HTMLElement>('.method-track')!;
      const steps = gsap.utils.toArray<HTMLElement>('.method-step');
      const D = 3.3;
      const tl = gsap.timeline({ paused: true });
      tl.set('.method-needle', { autoAlpha: 1 });
      if (wide) {
        tl.fromTo('.method-thread i', { xPercent: -101 }, { xPercent: 0, duration: D, ease: 'none' }, 0)
          .fromTo('.method-needle', { x: -50 }, { x: () => track.offsetWidth - 10, duration: D, ease: 'none' }, 0);
      } else {
        tl.fromTo('.method-thread i', { yPercent: -101 }, { yPercent: 0, duration: D, ease: 'none' }, 0)
          .fromTo('.method-needle', { y: -40 }, { y: () => track.offsetHeight - 10, duration: D, ease: 'none' }, 0);
      }
      steps.forEach((s, i) => {
        const at = wide ? (i / steps.length) * D : (s.offsetTop / track.offsetHeight) * D;
        tl.from(s.querySelector('.method-knot'), { scale: 0, duration: 0.6, ease: 'back.out(3)' }, at)
          .from(s.querySelectorAll('.method-num, h3, p'), { y: 26, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, at + 0.05);
      });
      tl.to('.method-needle', { autoAlpha: 0, duration: 0.5 }, D);
      ScrollTrigger.create({ trigger: track, start: 'top 75%', once: true, onEnter: () => tl.play() });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="method" id="metodo">
      <header className="method-head">
        <p className="kicker"><span>{method.name}</span><span>Como a Dra. Nayara trabalha</span></p>
        <h2 className="method-title">Naturalidade <em>com precisão.</em></h2>
        <p className="method-lead">{method.lead}</p>
      </header>
      <div className="method-track">
        <span className="method-thread" aria-hidden="true"><i /></span>
        <Needle className="method-needle" />
        <ol className="method-steps">
          {method.steps.map((s, i) => (
            <li className="method-step" key={s.word}>
              <span className="method-knot" aria-hidden="true" />
              <span className="method-num">{['I', 'II', 'III'][i]}</span>
              <h3>{s.word}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 5. Destaque: flacidez pós-emagrecimento, como página de revista ---------- */
export function Feature() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.feature', () => gsap.timeline()
      .add(touch
        ? gsap.from('.feature-photo', { y: 40, autoAlpha: 0, duration: 1.4, ease: 'expo.out' })
        : gsap.fromTo('.feature-photo', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }))
      .add(words('.feature-q', { stagger: 0.05 }), 0.4)
      .from('.feature-kicker, .feature-text, .feature .btn', { y: 22, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.9), 'top 70%');
    if (!touch) {
      gsap.fromTo('.feature-photo img', { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.feature', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
  }, { scope: ref });

  return (
    <section ref={ref} className="feature" aria-labelledby="feature-q">
      <figure className="feature-photo">
        <img src={photos.feature.src} alt={photos.feature.alt} width={760} height={880} loading="lazy" />
      </figure>
      <div className="feature-copy">
        <p className="feature-kicker">Flacidez facial · inclusive pós-emagrecimento</p>
        <h2 className="feature-q" id="feature-q">{feature.question}</h2>
        <p className="feature-text">{feature.text}</p>
        <a className="btn btn--ink" href={serviceHref('Tratamento de flacidez facial')} target="_blank" rel="noopener noreferrer">
          <WhatsIcon className="btn-ico" /> {feature.cta}
        </a>
      </div>
    </section>
  );
}

/* ---------- 6. Quem atende: o nome bordado em pontos dourados ---------- */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const text = useRef<SVGTextElement>(null);

  // Ajusta o desenho do nome à largura real da fonte.
  useLayoutEffect(() => {
    const b = text.current!.getBBox();
    svg.current!.setAttribute('viewBox', `${b.x - 6} ${b.y - 4} ${b.width + 12} ${b.height + 8}`);
  }, []);

  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.about-sign', () => gsap.timeline()
      .fromTo('.about-sign .sign-reveal', { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut', transformOrigin: '0% 50%' })
      .from('.about-last', { y: 30, autoAlpha: 0, duration: 1.2, ease: 'expo.out' }, 1.2), 'top 80%');
    onEnter('.about-body', () => gsap.timeline()
      .add(touch
        ? gsap.from('.about-photo', { y: 40, autoAlpha: 0, duration: 1.3, ease: 'expo.out' })
        : gsap.fromTo('.about-photo', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' }))
      .from('.about-story p, .about-facts li', { y: 22, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.4), 'top 75%');
  }, { scope: ref });

  return (
    <section ref={ref} className="about" id="dra-nayara">
      <p className="kicker"><span>{about.kicker}</span><span>{site.role}</span></p>
      <h2 className="about-sign">
        <span className="sr">{site.doctor}</span>
        <svg ref={svg} className="sign-svg" viewBox="0 0 900 260" aria-hidden="true">
          <defs>
            <mask id="sign-mask" maskUnits="userSpaceOnUse" x="-50" y="-300" width="2000" height="700">
              <rect className="sign-reveal" x="-50" y="-300" width="2000" height="700" fill="#fff" />
            </mask>
          </defs>
          <text ref={text} className="sign-text" x="0" y="200" mask="url(#sign-mask)">{site.firstName}</text>
        </svg>
        <span className="about-last" aria-hidden="true">{site.lastName}</span>
      </h2>

      <div className="about-body">
        <figure className="about-photo">
          <img src={photos.about.src} alt={photos.about.alt} width={640} height={600} loading="lazy" />
        </figure>
        <div className="about-story">
          {about.story.map((p) => <p key={p}>{p}</p>)}
          <ul className="about-facts">
            <li><span>Formação</span>{site.role}</li>
            <li><span>Registro</span>{site.registry ? `${site.registryLabel} ${site.registry}` : `${site.registryLabel} · nº a confirmar`}</li>
            <li><span>Criadora do</span>{method.name}</li>
            <li><span>Atende em</span>{site.clinic} · {site.cityShort}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Perguntas e respostas, em formato de entrevista ---------- */
export function Faq() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.faq-head', () => words('.faq-title', { stagger: 0.06 }));
  }, { scope: ref });

  return (
    <section ref={ref} className="faq" id="perguntas">
      <header className="faq-head">
        <p className="kicker"><span>Perguntas</span><span>e respostas</span></p>
        <h2 className="faq-title">O que as pacientes <em>perguntam primeiro.</em></h2>
      </header>
      <dl className="faq-list">
        {faq.map((f, i) => (
          <div className="faq-item rv" key={f.q}>
            <dt><span>{String(i + 1).padStart(2, '0')}</span>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- 8. Contato e o espaço ---------- */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [map, setMap] = useState(false);
  useGSAP(() => {
    if (reducedMotion) return;
    onEnter('.contact', () => gsap.timeline()
      .add(words('.contact-title', { stagger: 0.06 }))
      .from('.contact-lines li', { y: 20, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07 }, 0.4)
      .from('.contact .btn', { y: 20, autoAlpha: 0, duration: 1, ease: 'expo.out' }, 0.5), 'top 72%');
  }, { scope: ref });

  return (
    <section ref={ref} className="contact" id="contato">
      <div className="contact-copy">
        <p className="kicker"><span>Agende</span><span>Com hora marcada</span></p>
        <h2 className="contact-title">Que a próxima vez <em>seja agora.</em></h2>
        <p className="contact-lead rv">A primeira conversa é pelo WhatsApp: você conta o que deseja e agenda sua avaliação com a Dra. Nayara.</p>
        <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon className="btn-ico" /> Agendar pelo WhatsApp</a>
        <ul className="contact-lines">
          <li><span>WhatsApp</span><a href={bookHref} target="_blank" rel="noopener noreferrer">{site.phone}</a></li>
          <li><span>Endereço</span><a href={site.maps} target="_blank" rel="noopener noreferrer">{site.addressFull}</a></li>
          <li><span>Horário</span>{site.hours}</li>
          <li><span>Instagram</span><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></li>
        </ul>
      </div>
      <div className="contact-map rv">
        <div className="place">
          {map ? (
            <iframe title={`Mapa: ${site.clinicFull}, ${site.address}`} src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="place-card">
              <svg className="place-streets" viewBox="0 0 400 400" aria-hidden="true">
                <path d="M-10 250 C 120 230, 260 260, 410 236" />
                <path d="M150 -10 C 160 120, 140 260, 170 410" />
                <path d="M-10 90 L 410 130" className="thin" />
                <path d="M300 -10 L 280 410" className="thin" />
              </svg>
              <Monogram className="place-pin" />
              <p className="place-street">Silva Jardim, <em>3906</em></p>
              <p className="place-city">{site.city} · {site.state}</p>
            </div>
          )}
        </div>
        <div className="place-actions">
          <a className="link" href={site.maps} target="_blank" rel="noopener noreferrer">Como chegar <Arrow /></a>
          {!map && <button type="button" className="link link--btn" onClick={() => setMap(true)}>Ver o mapa aqui <Arrow /></button>}
        </div>
        <p className="contact-space"><strong>O espaço.</strong> Um consultório claro, na Rua Silva Jardim, preparado para atender com calma e com hora marcada.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Monogram />
        <div>
          <p className="footer-name">{site.clinicFull}</p>
          <p>{site.doctor} · {site.role}{site.registry ? ` · ${site.registryLabel} ${site.registry}` : ''}</p>
          <p>{site.addressFull} · {site.phone}</p>
        </div>
        <a className="footer-ig" href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle} <Arrow /></a>
      </div>
      <p className="footer-legal">
        As informações deste site são educativas e não substituem a avaliação individual. Cada procedimento é indicado
        depois de uma consulta.
      </p>
      <p className="footer-legal">© {new Date().getFullYear()} {site.clinic} · Site por 03 Agency</p>
    </footer>
  );
}
