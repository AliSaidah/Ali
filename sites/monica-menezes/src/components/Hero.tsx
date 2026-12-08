import { useRef } from 'react';
import { site, bookHref, fullAddress } from '../content';
import { gsap, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';
import { Brow, Sparkle, Arrow } from './Brand';

// Topo: a foto da Mônica se abre como um olho (recorte amendoado), o delineado dourado é traçado
// na pálpebra e a sobrancelha acima é desenhada fio a fio. A frase dela é o título.
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const hairs = gsap.utils.toArray<SVGPathElement>('.hero .hair');
    gsap.set(hairs, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set('.hero-liner', { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
    tl.fromTo('.hero-kicker', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
      .fromTo('.hero-word', { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 1.3, stagger: 0.07, clearProps: 'transform' }, 0.05);

    if (touch) {
      // No toque: sem recorte animado, só subida e opacidade.
      tl.fromTo('.hero-eye-photo', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.35);
    } else {
      // A pálpebra abre: escala vertical do recorte (em unidades da caixa, centro em y = 0.5).
      const lid = document.querySelector('#mm-almond path')!;
      const eye = { s: 0.03 };
      const setLid = () => lid.setAttribute('transform', `translate(0 0.5) scale(1 ${eye.s}) translate(0 -0.5)`);
      setLid();
      tl.to(eye, { s: 1, duration: 1.5, ease: 'power3.inOut', onUpdate: setLid, onComplete: () => lid.removeAttribute('transform') }, 0.3)
        .fromTo('.hero-eye-photo img', { scale: 1.75 }, { scale: 1.38, duration: 2.4, ease: 'power3.out' }, 0.3);
    }
    tl.to('.hero-liner', { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: 'power2.inOut' }, 1.2)
      .fromTo(hairs, { autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.45, ease: 'power1.out', stagger: { each: 0.011 } }, 1.35)
      .fromTo('.hero-sparkle', { scale: 0, rotate: -90, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.1, ease: 'back.out(2.2)' }, 2.9)
      .fromTo('.hero-shine', { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 1.6, ease: 'power2.inOut' }, 2.8)
      .fromTo('.hero-foot > *', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, clearProps: 'transform' }, 1.4);

    // Rolagem: a foto desce mais devagar (leve) e a sobrancelha sobe um pouco.
    if (!touch) {
      gsap.to('.hero-eye-photo', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-eye .brow', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  }, { scope: root });

  const words = (text: string) => text.split(' ').map((w, i) => <span key={i} className="hero-word">{w}{' '}</span>);

  return (
    <section ref={root} className="hero" id="inicio">
      <h1 className="sr-only">{site.quote}. {site.name}: micropigmentação, sobrancelhas e estética facial em São José do Rio Preto.</h1>

      <svg width="0" height="0" className="sr-only" aria-hidden="true">
        <clipPath id="mm-almond" clipPathUnits="objectBoundingBox">
          <path d="M0 0.52C0.16 0.06 0.4 -0.02 0.6 0.04 0.78 0.1 0.92 0.3 1 0.5 0.86 0.86 0.62 1 0.44 0.98 0.24 0.96 0.1 0.8 0 0.52Z" />
        </clipPath>
      </svg>

      <div className="wrap hero-grid">
        <p className="hero-kicker kicker">Estética do olhar · Rio Preto</p>
        <p className="hero-t1" aria-hidden="true">{words('O olhar é o espelho')}</p>

        <figure className="hero-eye" aria-hidden="true">
          <Brow className="hero-brow" />
          <div className="hero-eye-stage">
            <div className="hero-eye-photo">
              <img src={site.photo} alt="" width={1080} height={1350} {...{ fetchpriority: "high" }} />
            </div>
            <svg className="hero-liner-svg" viewBox="0 0 100 57" >
            <path className="hero-liner" d="M0 29.6C16 3.4 40 -1.1 60 2.3 78 5.7 92 17.1 100 28.5L107 21" pathLength={1} />
            </svg>
          </div>
          <figcaption className="hero-cap">Fig. 01 · {site.owner}, {site.role.toLowerCase()}</figcaption>
        </figure>

        <p className="hero-t2" aria-hidden="true">{words('da alma,')}</p>
        <p className="hero-t3" aria-hidden="true">
          {words('eu faço o seu')}
          <span className="hero-word hero-shine"><em>brilhar</em></span>
          <Sparkle className="hero-sparkle" />
        </p>

        <div className="hero-foot">
          <p className="hero-intro">{site.intro}</p>
          <div className="hero-actions">
            <a className="btn btn--ink" href={bookHref} target="_blank" rel="noopener noreferrer">Agendar avaliação <Arrow /></a>
            <a className="link-line" href="#servicos" onClick={(e) => { e.preventDefault(); scrollToTarget('#servicos'); }}>Ver serviços</a>
          </div>
          <dl className="hero-info">
            <div><dt>Onde</dt><dd>{fullAddress.replace(', São José do Rio Preto - SP, 15014-090', '')}<br />São José do Rio Preto · SP</dd></div>
            <div><dt>Quando</dt><dd>Seg a sex, 8h às 19h<br />Sábado, 8h às 17h</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
