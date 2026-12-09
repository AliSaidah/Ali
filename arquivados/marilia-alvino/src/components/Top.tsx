import { useMemo, useRef } from 'react';
import { gsap, useGSAP, SplitText, ScrollTrigger, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, photos, bookHref, serviceHref, services, manifesto, type Service } from '../content';
import { cellPolygons, rng } from '../lib/cells';
import { CellCanvas } from './CellCanvas';
import { Arrow, WhatsIcon } from './Brand';

const ORIGIN: [number, number] = [0.5, 0.36];
// Contorno da foto: uma célula de sete lados, dentro do círculo do retrato original.
export const CELL_SHAPE = '45.5,7.5 88.2,25.7 96.6,60.3 73.6,94.6 35,96.2 7,63.6 13.9,32';
const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/* ---------- Topo: preto | branco, como a camisa e a gravata ---------- */

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const tiles = useMemo(() => cellPolygons(30, 21), []);

  useGSAP(() => {
    if (reducedMotion) return;
    const tl = gsap.timeline({ delay: 0.35 });
    // a foto nasce célula por célula
    tl.fromTo('.hero-outline polygon', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
      .to('.hero-veil polygon', { opacity: 0, duration: 0.55, ease: 'power2.out', stagger: { each: 0.04, from: 'random' } }, 0.45)
      .set('.hero-veil', { display: 'none' });

    // título: as letras se regeneram em ordem aleatória, nas duas cópias (tinta e papel) ao mesmo tempo
    const copies = gsap.utils.toArray<HTMLElement>('.ht');
    const splits = copies.map((el) => SplitText.create(el.querySelectorAll('.ht-line'), { type: 'chars' }));
    const n = splits[0].chars.length;
    const r = rng(9);
    const order = Array.from({ length: n }, (_, i) => i).sort(() => r() - 0.5);
    const delays: number[] = [];
    order.forEach((idx, k) => { delays[idx] = k * 0.045; });
    const all = splits.flatMap((s) => s.chars);
    tl.from(all, {
      yPercent: 42, opacity: 0, duration: 1.3, ease: 'expo.out',
      delay: (i: number) => delays[i % n],
    }, 0.6);
    tl.from('.hero-light > *', { y: 24, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }, 1.3);
    tl.from('.hero-fig, .hero-hint', { autoAlpha: 0, duration: 1.2 }, 1.8);
  }, { scope: ref });

  return (
    <section ref={ref} className="hero" id="inicio">
      <div className="hero-dark">
        <CellCanvas className="hero-canvas" origin={ORIGIN} delay={0.15} />
        <figure className="hero-portrait">
          <div className="hero-photo">
            <img src={photos.portrait.src} alt={photos.portrait.alt} width={632} height={632} />
            <svg className="hero-veil" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {tiles.map((t, i) => <polygon key={i} points={t.points} />)}
            </svg>
          </div>
          <svg className="hero-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={CELL_SHAPE} pathLength={1} />
          </svg>
          <figcaption className="hero-fig"><span>Fig. 01</span> {site.name}</figcaption>
        </figure>
        <p className="hero-hint" aria-hidden="true">
          <span className="hint-dot" /> {coarse ? 'Toque no tecido' : 'Passe o cursor'}: as células se renovam
        </p>
      </div>

      <div className="hero-light">
        <p className="hero-kicker"><span>Nova era</span><i /> {site.cityShort}, {site.state}</p>
        <p className="hero-lead">
          Bioestimulador, botox, preenchimento HOF, microfocado e limpeza de pele, com especialidade em <strong>cicatriz de acne</strong>.
        </p>
        <div className="hero-ctas">
          <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon className="btn-ico" /> Agendar avaliação</a>
          <a className="link-line" href="#cuidados" onClick={(e) => { e.preventDefault(); scrollToTarget('#cuidados'); }}>Ver os cuidados <Arrow /></a>
        </div>
      </div>

      <div className="hero-title">
        <h1 className="ht ht--ink">
          <span className="ht-line ht-l1">Estética</span>
          <span className="ht-line ht-l2">Regenerativa</span>
          <span className="sr"> em São José do Rio Preto · {site.name}</span>
        </h1>
        <div className="ht ht--paper" aria-hidden="true">
          <span className="ht-line ht-l1">Estética</span>
          <span className="ht-line ht-l2">Regenerativa</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Manifesto: a frase da bio, que se regenera letra por letra ---------- */

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const split = SplitText.create('.mf-quote p', { type: 'words,chars' });
    gsap.set(split.chars, { opacity: 0 });
    ScrollTrigger.create({
      trigger: '.mf-quote', start: 'top 78%', once: true,
      onEnter: () => {
        gsap.to(split.chars, { opacity: 1, duration: 0.5, ease: 'power1.out', stagger: { each: 0.016, from: 'random' } });
        gsap.fromTo(split.chars, { color: '#B08E52' }, { color: 'inherit', duration: 1.4, ease: 'power2.out', stagger: { each: 0.016, from: 'random' }, clearProps: 'color' });
      },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="manifesto" id="regenerativa">
      <div className="sec-label rv"><span className="idx">01</span> {manifesto.kicker}</div>
      <blockquote className="mf-quote">
        <p>Nova era da Estética Regenerativa <span className="amp">&amp;</span> Rejuvenescimento.</p>
        <footer className="rv">A frase que abre o perfil de <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></footer>
      </blockquote>
      <div className="mf-body">
        <p className="mf-lead rv">{manifesto.lead}</p>
        <div className="mf-compare rv" aria-label="Disfarçar e estimular">
          <div><span className="mf-k">Disfarçar</span><span className="mf-v">cobre o que aparece</span></div>
          <div className="is-on"><span className="mf-k">Estimular</span><span className="mf-v">a pele trabalha por ela mesma</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cuidados: seis lâminas de microscópio ---------- */

function Lens({ seed, count, id }: { seed: number; count: number; id: string }) {
  const cells = useMemo(() => cellPolygons(count, seed * 97 + 5, 100, 100, 3), [seed, count]);
  return (
    <svg className="lens" viewBox="0 0 100 100" aria-hidden="true">
      <defs><clipPath id={id}><circle cx="50" cy="50" r="47" /></clipPath></defs>
      <circle className="lens-bg" cx="50" cy="50" r="47" />
      <g clipPath={`url(#${id})`}>
        <g className="lens-tissue">
          {cells.map((c, i) => (
            <g key={i}>
              <polygon points={c.points} pathLength={1} />
              <circle cx={c.cx} cy={c.cy} r={1.1} />
            </g>
          ))}
        </g>
      </g>
      <circle className="lens-ring" cx="50" cy="50" r="47" />
      <circle className="lens-ring2" cx="50" cy="50" r="49.3" />
    </svg>
  );
}

function Slide({ s }: { s: Service }) {
  return (
    <li className={`slide${s.star ? ' slide--star' : ''}`}>
      <div className="slide-label">
        <span className="slide-n">Nº {s.n}</span>
        <h3>{s.name}</h3>
        <span className="slide-latin">{s.latin}</span>
      </div>
      <div className="slide-glass">
        <Lens seed={s.seed} count={s.star ? 30 : 14 + (s.seed % 4) * 4} id={`lens-${s.n}`} />
        <p>{s.text}</p>
        <a className="slide-cta" href={serviceHref(s.name)} target="_blank" rel="noopener noreferrer" aria-label={`Agendar ${s.name} pelo WhatsApp`}>
          Agendar <Arrow />
        </a>
      </div>
    </li>
  );
}

export function Services() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.utils.toArray<HTMLElement>('.slide').forEach((el, i) => {
      const dx = window.innerWidth < 820 ? 36 : 70;
      gsap.set(el, { x: i % 2 ? dx : -dx, autoAlpha: 0 });
      gsap.set(el.querySelectorAll('.lens-tissue polygon'), { strokeDashoffset: 1 });
      ScrollTrigger.create({
        trigger: el, start: 'top 86%', once: true,
        onEnter: () => {
          gsap.to(el, { x: 0, autoAlpha: 1, duration: 1.3, ease: 'expo.out' });
          gsap.to(el.querySelectorAll('.lens-tissue polygon'), { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out', stagger: { each: 0.03, from: 'center' }, delay: 0.25 });
          gsap.from(el.querySelector('.lens-tissue'), { scale: 1.35, rotate: -14, transformOrigin: '50% 50%', duration: 2, ease: 'expo.out' });
        },
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="cuidados" id="cuidados">
      <header className="cd-head">
        <div className="sec-label rv"><span className="idx">02</span> Cuidados</div>
        <h2 className="cd-title rv">Seis cuidados.<br /><em>Uma pele</em> de cada vez.</h2>
        <p className="cd-note rv">Cada procedimento começa por uma avaliação. Toque em “Agendar” e a mensagem já chega com o nome do cuidado.</p>
      </header>
      <ol className="slides">
        {services.map((s) => <Slide key={s.n} s={s} />)}
      </ol>
    </section>
  );
}
