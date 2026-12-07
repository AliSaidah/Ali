import { useEffect, useRef, useState } from 'react';
import {
  site, B, DEMO, photos, hours, quote, bookHref, askHref, address, mapsHref, mapsEmbed,
  projectSteps, contourAims, concerns, treatments, summerLines, faq,
} from '../content';
import { gsap, SplitText, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';
import { Arrow, Eyebrow, Monogram, Logo } from './Brand';

/* Foto (ou, no modo demo, um painel abstrato sem pessoa). */
function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  if (!src) return <div className={`photo-fake ${className}`} role="img" aria-label="Espaço para foto" />;
  return <img className={className} src={src} alt={alt} decoding="async" />;
}

/* ---------- Hero: a linha dourada desenha o contorno ---------- */
const RELAXED = 'M 230 0 C 200 70, 60 90, 60 220 C 60 330, 150 380, 160 470 C 170 560, 40 640, 40 760 C 40 840, 80 880, 90 900';
const DEFINED = 'M 230 0 C 200 70, 60 90, 60 220 C 60 330, 184 376, 190 470 C 196 564, 40 640, 40 760 C 40 840, 80 880, 90 900';
const SEAM_R = 'M 216 0 C 186 66, 44 88, 44 220 C 44 334, 134 384, 144 470 C 154 556, 24 636, 24 760 C 24 846, 64 884, 74 900';
const SEAM_D = 'M 216 0 C 186 66, 44 88, 44 220 C 44 334, 168 380, 174 470 C 180 560, 24 636, 24 760 C 24 846, 64 884, 74 900';

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    if (reducedMotion) {
      gsap.set('.hc-line', { attr: { d: DEFINED } });
      gsap.set('.hc-seam', { attr: { d: SEAM_D } });
      gsap.set('.hc-waist', { attr: { cx: 190 } });
      return;
    }
    const split = SplitText.create('.hero-title', { type: 'words', mask: 'words' });
    const t = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    t.fromTo('.hero-photo .unfold-in', { yPercent: 101 }, { yPercent: 0, duration: 1.5, ease: 'expo.inOut' }, 0)
      .fromTo('.hero-photo img, .hero-photo .photo-fake', { yPercent: -60, scale: 1.18 }, { yPercent: 0, scale: 1, duration: 1.5, ease: 'expo.inOut' }, 0)
      .fromTo(split.words, { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.07 }, 0.25)
      .fromTo('.hc-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.1, ease: 'power2.inOut' }, 0.7)
      .fromTo('.hc-dot', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(3)', stagger: 0.5 }, 1.1)
      .fromTo('.hc-label', { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.5, ease: 'power3.out' }, 1.2)
      .fromTo('.hc-seam', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: 'power1.out' }, 2.4)
      // o contorno se define: a cintura da linha se aproxima
      .to('.hc-line', { attr: { d: DEFINED }, duration: 1.6, ease: 'power3.inOut' }, 2.7)
      .to('.hc-seam', { attr: { d: SEAM_D }, duration: 1.6, ease: 'power3.inOut' }, 2.7)
      .to('.hc-waist', { attr: { cx: 190 }, duration: 1.6, ease: 'power3.inOut' }, 2.7)
      .to('.hc-label--waist', { x: 10, duration: 1.6, ease: 'power3.inOut' }, 2.7)
      .fromTo('.hero [data-h]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 0.9);
    tl.current = t;
    return () => split.revert();
  }, { scope: root });

  useEffect(() => { if (ready) tl.current?.play(); }, [ready]);

  return (
    <section ref={root} id="inicio" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker" data-h>Contorno corporal · {site.city}</p>
          <h1 className="hero-title">
            Cada corpo tem sua <em>história</em>, seus detalhes e sua beleza.
          </h1>
          <p className="hero-lead" data-h>
            A {site.name} é a clínica da esteticista {site.owner}. Protocolos próprios de contorno
            corporal, sempre com uma avaliação personalizada antes de começar.
          </p>
          <div className="hero-actions" data-h>
            <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar avaliação no WhatsApp <Arrow /></a>
            <a className="link-line" href="#protocolos" onClick={(e) => { e.preventDefault(); scrollToTarget('#protocolos'); }}>Conhecer os protocolos</a>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-photo unfold">
            <div className="unfold-in"><Photo src={photos.portrait} alt={`${site.owner}, esteticista da ${site.name}`} /></div>
          </div>
          <div className="hero-contour" aria-hidden="true">
            <svg viewBox="0 0 300 900">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#E2C68F" /><stop offset="0.5" stopColor="#B08A4F" /><stop offset="1" stopColor="#D9B97E" />
                </linearGradient>
              </defs>
              <path className="hc-seam" d={SEAM_R} />
              <path className="hc-line" d={RELAXED} pathLength={1} />
              <circle className="hc-dot" cx="60" cy="220" r="6" />
              <circle className="hc-dot hc-waist" cx="160" cy="470" r="6" />
              <circle className="hc-dot" cx="40" cy="760" r="6" />
            </svg>
            <span className="hc-label" style={{ left: '24%', top: '24.4%' }}>Avaliação personalizada</span>
            <span className="hc-label hc-label--waist" style={{ left: '58%', top: '52.2%' }}>Protocolo sob medida</span>
            <span className="hc-label" style={{ left: '17%', top: '84.4%' }}>Contorno Corporal {B}</span>
          </div>
          <figcaption data-h>{site.owner} · {site.role} · criadora do Contorno Corporal {B}</figcaption>
        </figure>
      </div>
      <div className="wrap hero-meta" data-h>
        <span>{address}</span>
        <span>{hours.map((h) => `${h.days}, ${h.time}`).join(' · ')}</span>
      </div>
    </section>
  );
}

/* ---------- A clínica ---------- */
export function About() {
  return (
    <section className="clinic" aria-labelledby="clinic-t">
      <div className="wrap clinic-grid">
        <Eyebrow>A clínica</Eyebrow>
        <h2 id="clinic-t" className="clinic-text" data-lines>
          Foco em contorno corporal e em protocolos <em>próprios</em>, pensados para cada corpo.
          Antes de qualquer etapa, uma avaliação personalizada.
        </h2>
        <p className="clinic-side" data-reveal>
          “{quote}”
          <span>— {site.owner}</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Protocolos próprios ---------- */
export function Protocols() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    const st = { trigger: '.steps', start: 'top 78%', toggleActions: 'play none none none' } as const;
    gsap.fromTo('.steps-line path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', scrollTrigger: st });
    gsap.fromTo('.step-dot', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', stagger: 0.36, delay: 0.25, scrollTrigger: st });
    gsap.fromTo('.step-body', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.36, delay: 0.35, scrollTrigger: st });
  }, { scope: root });

  return (
    <section ref={root} id="protocolos" className="protocols" aria-labelledby="prot-t">
      <div className="wrap">
        <header className="sec-head">
          <Eyebrow>Protocolos próprios</Eyebrow>
          <h2 id="prot-t" className="sec-title" data-split>Criados pela {site.nick}. <em>Feitos</em> para você.</h2>
        </header>

        <article className="project" aria-labelledby="proj-t">
          <div className="project-head">
            <h3 id="proj-t">Projeto {B} <em>2.1</em></h3>
            <p data-reveal>Um protocolo em etapas, na mesma ordem em todas as sessões.</p>
          </div>
          <div className="steps">
            <svg className="steps-line" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M0,128 C40,128 60,110 100,110 S250,46 300,46 S450,110 500,110 S650,46 700,46 S850,110 900,110 S970,96 1000,88" />
            </svg>
            <ol className="steps-list">
            {projectSteps.map((s, i) => (
              <li key={s.name} className={`step ${i % 2 ? 'is-up' : ''}`}>
                <span className="step-dot" aria-hidden="true" />
                <div className="step-body">
                  <span className="step-n">0{i + 1}</span>
                  <h4>{s.name}</h4>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
            </ol>
          </div>
        </article>

        <article className="contour" aria-labelledby="cont-t">
          <div className="contour-mono" aria-hidden="true"><Monogram /></div>
          <div className="contour-copy">
            <p className="contour-kicker" data-reveal>Assinatura da clínica</p>
            <h3 id="cont-t" data-split>Contorno Corporal <em>{B}</em></h3>
            <p className="contour-text" data-reveal>
              O protocolo de contorno corporal criado pela {site.owner}. Para quem busca:
            </p>
            <ul className="contour-aims">
              {contourAims.map((a) => <li key={a} data-reveal><span aria-hidden="true" />{a}</li>)}
            </ul>
            <div className="contour-actions" data-reveal>
              <a className="btn btn--gold" href={askHref(`o Contorno Corporal ${B}`)} target="_blank" rel="noopener noreferrer">Quero fazer minha avaliação <Arrow /></a>
              <small>A indicação é feita na avaliação. Cada corpo responde de um jeito.</small>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- Tratamentos ---------- */
export function Treatments() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.utils.toArray<HTMLElement>('.t-row').forEach((row) => {
      const st = { trigger: row, start: 'top 88%', toggleActions: 'play none none none' } as const;
      gsap.fromTo(row.querySelector('.t-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: 'expo.inOut', scrollTrigger: st });
      gsap.fromTo(row.querySelectorAll('.t-anim'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.2, ease: 'power3.out', scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section ref={root} id="tratamentos" className="treat" aria-labelledby="treat-t">
      <div className="wrap treat-grid">
        <div className="treat-aside">
          <Eyebrow>Tratamentos</Eyebrow>
          <h2 id="treat-t" className="sec-title" data-split>Do frio da <em>crio</em> ao cuidado no pós.</h2>
          <p data-reveal>Todos começam por uma avaliação. Para:</p>
          <ul className="concerns" data-reveal>{concerns.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <ol className="t-list">
          {treatments.map((t, i) => (
            <li key={t.name} className="t-row">
              <span className="t-line" aria-hidden="true" />
              <span className="t-n t-anim">{String(i + 1).padStart(2, '0')}</span>
              <div className="t-main t-anim">
                <h3>{t.name}{t.tag && <span className="t-tag">{t.tag}</span>}</h3>
                <p>{t.text}</p>
              </div>
              {t.anchor ? (
                <a className="t-go t-anim" href={t.anchor} onClick={(e) => { e.preventDefault(); scrollToTarget(t.anchor!); }}>Ver projeto <Arrow /></a>
              ) : (
                <a className="t-go t-anim" href={askHref(t.name)} target="_blank" rel="noopener noreferrer" aria-label={`Perguntar sobre ${t.name} no WhatsApp`}>Perguntar <Arrow /></a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Projeto Verão: legendas que "deslizam" como no carrossel ---------- */
export function Summer() {
  const [idx, setIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const next = () => setIdx((i) => (i + 1) % summerLines.length);
  const prev = () => setIdx((i) => (i - 1 + summerLines.length) % summerLines.length);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = setTimeout(next, 5600);
    return () => clearTimeout(id);
  }, [idx, inView]);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.summer-title .w', { yPercent: 110 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.summer', start: 'top 65%', toggleActions: 'play none none none' } });
  }, { scope: root });

  return (
    <section ref={root} id="verao" className={`summer ${inView ? 'is-in' : ''}`} aria-labelledby="sum-t">
      <div className="wrap summer-grid">
        <div className="summer-photo unfold" data-unfold>
          <div className="unfold-in"><Photo src={photos.summer} alt={`${site.owner} na campanha do Projeto Verão`} /></div>
          <span className="summer-stamp" aria-hidden="true">Summer {B}</span>
        </div>
        <div className="summer-copy">
          <Eyebrow>Projeto Verão · Summer {B}</Eyebrow>
          <h2 id="sum-t" className="summer-title">
            <span className="mask"><span className="w">Projeto</span></span>{' '}
            <span className="mask"><span className="w"><em>Verão</em></span></span>
          </h2>
          <div
            className="summer-slides"
            onPointerDown={(e) => { startX.current = e.clientX; }}
            onPointerUp={(e) => {
              if (startX.current == null) return;
              const dx = e.clientX - startX.current; startX.current = null;
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
            }}
            aria-live="polite"
          >
            {summerLines.map((l, i) => (
              <p key={i} className={`summer-line ${i === idx ? 'is-on' : ''}`} aria-hidden={i !== idx}>
                <span className="mask"><span>{l.a}</span></span>
                <span className="mask"><span>{l.b}</span></span>
              </p>
            ))}
          </div>
          <div className="summer-ctrl">
            <button type="button" className="swipe" onClick={next} aria-label="Próxima legenda">
              <span className="swipe-track"><span key={`${idx}-${inView}`} className="swipe-fill" /></span>
              deslize
            </button>
            <span className="summer-count" aria-hidden="true">{idx + 1} / {summerLines.length}</span>
          </div>
          <a className="btn btn--ink" href={askHref('o Projeto Verão')} target="_blank" rel="noopener noreferrer">Quero entrar no Projeto Verão <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Quem atende ---------- */
export function Specialist() {
  return (
    <section id="beatriz" className="spec" aria-labelledby="spec-t">
      <div className="wrap spec-grid">
        <div className="spec-copy">
          <Eyebrow>Quem atende</Eyebrow>
          <h2 id="spec-t" className="spec-name" data-split>{site.owner.split(' ')[0]} <em>{site.owner.split(' ').slice(1).join(' ')}</em></h2>
          <p className="spec-role" data-reveal>
            {site.role}{site.registry ? ` · ${site.registry}` : ''} · criadora do Contorno Corporal {B} e do Projeto {B} 2.1
          </p>
          <p className="spec-text" data-reveal>
            Na {site.name}, cada protocolo começa por uma avaliação personalizada: entender o seu corpo e
            o que você quer cuidar antes de indicar qualquer etapa.
          </p>
          <a className="link-line" href={site.instagram[0].url} target="_blank" rel="noopener noreferrer" data-reveal>{site.instagram[0].handle} no Instagram</a>
        </div>
        <div className="spec-photo unfold" data-unfold>
          <div className="unfold-in"><Photo src={photos.clinic} alt={`${site.owner} na ${site.name}`} /></div>
        </div>
        <div className="spec-mono" aria-hidden="true"><Monogram /></div>
      </div>
    </section>
  );
}

/* ---------- Contato: a parede dourada da recepção ---------- */
export function Contact() {
  return (
    <section id="contato" className="wall" aria-labelledby="wall-t">
      <div className="wall-sheen" aria-hidden="true" />
      <div className="wrap wall-grid">
        <div className="wall-copy">
          <div className="wall-logo" data-reveal><Logo /></div>
          <h2 id="wall-t" className="wall-title" data-split>Venha conhecer a <em>clínica.</em></h2>
          <dl className="wall-info">
            <div data-reveal><dt>Endereço</dt><dd>{site.street}<br />{site.city} — {site.uf}</dd></div>
            <div data-reveal><dt>Horário</dt><dd>{hours.map((h) => <span key={h.days}>{h.days}: {h.time}<br /></span>)}</dd></div>
            <div data-reveal><dt>WhatsApp</dt><dd><a href={bookHref} target="_blank" rel="noopener noreferrer">{site.phone}</a></dd></div>
            <div data-reveal><dt>Instagram</dt><dd>{site.instagram.map((s) => <span key={s.handle}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.handle}</a><br /></span>)}</dd></div>
          </dl>
          <div className="wall-actions" data-reveal>
            <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp <Arrow /></a>
            <a className="link-line" href={mapsHref} target="_blank" rel="noopener noreferrer">Como chegar</a>
          </div>
        </div>
        <div className="wall-map" data-reveal>
          {mapsEmbed ? (
            <iframe title={`Mapa: ${site.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="map-fake">Mapa da clínica</div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Perguntas frequentes (todas abertas, boas para o Google e para IA) ---------- */
export function Faq() {
  return (
    <section id="duvidas" className="faq" aria-labelledby="faq-t">
      <div className="wrap faq-grid">
        <header>
          <Eyebrow>Dúvidas</Eyebrow>
          <h2 id="faq-t" className="sec-title" data-split>Perguntas <em>frequentes</em></h2>
        </header>
        <dl className="faq-list">
          {faq.map((f) => (
            <div key={f.q} className="faq-item" data-reveal>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand"><Logo /><p>Contorno corporal em {site.city} — {site.uf}.</p></div>
        <address>{address}<br /><a href={bookHref} target="_blank" rel="noopener noreferrer">{site.phone}</a></address>
        <ul>{site.instagram.map((s) => <li key={s.handle}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.handle}</a></li>)}</ul>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {site.name}{DEMO ? ' · demonstração com dados fictícios' : ''}</span>
        <span>Os resultados variam de pessoa para pessoa.</span>
      </div>
    </footer>
  );
}
