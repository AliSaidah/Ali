import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, reducedMotion, startLenis, EASE } from './lib/motion';
import { Nav, PreviewBadge, FloatCta, Footer } from './components/Chrome';
import { Hero } from './components/Hero';
import { About, Rituals, Porcelain, DaySpa, Club, Gift, Faq, Contact } from './components/Sections';

const once = (el: Element, start = 'top 86%') => ({ trigger: el, start, once: true });

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { startLenis(); }, []);

  useGSAP(() => {
    const html = document.documentElement;
    if (reducedMotion) { html.classList.add('is-ready', 'no-motion'); return; }
    let ctx: gsap.Context | null = null;

    const run = () => {
      ctx = gsap.context(() => {
        html.classList.add('is-ready');

        /* Abertura (sem tela de carregamento): o monograma se escreve em ouro, o título entra por baixo da máscara */
        const tl = gsap.timeline({ defaults: { ease: EASE } });
        tl.fromTo('.hero-mono .mono-stroke', { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.35 })
          .fromTo('.hero-mono .mono-fill', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power1.out' }, 1.5)
          .to('.hero-mono .mono-stroke', { opacity: 0, duration: 0.8 }, 2.4)
          .fromTo('[data-hero-line]', { yPercent: 105 }, { yPercent: 0, duration: 1.4, stagger: 0.14 }, 0.35)
          .fromTo('[data-hero-script]', { clipPath: 'inset(-20% 100% -40% 0)' }, { clipPath: 'inset(-20% 0% -40% 0)', duration: 1.5, ease: 'power2.inOut', clearProps: 'clipPath' }, 1.0)
          .fromTo('[data-hero-fade]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 }, 0.9)
          .fromTo('[data-hero-mirror]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6 }, 0.2)
          .fromTo('.hero-figure .mirror-glass img', { scale: 1.14 }, { scale: 1, duration: 2.4, clearProps: 'transform' }, 0.2)
          .fromTo('.hero-facts li', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 1.4);

        /* Títulos "escritos": cada linha se revela da esquerda para a direita, como tinta */
        const touch = window.matchMedia('(pointer: coarse)').matches;
        gsap.utils.toArray<HTMLElement>('[data-write]').forEach((el) => {
          if (touch) { gsap.fromTo(el, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: EASE, clearProps: 'transform', scrollTrigger: once(el) }); return; }
          gsap.fromTo(el, { clipPath: 'inset(-10% 100% -25% 0)' },
            { clipPath: 'inset(-10% 0% -25% 0)', duration: 1.3, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: once(el) });
        });
        /* Palavra em escrita: entra depois, com leve rotação */
        gsap.utils.toArray<HTMLElement>('[data-ink]').forEach((el) => {
          if (touch) { gsap.fromTo(el, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, delay: 0.3, ease: EASE, clearProps: 'transform', scrollTrigger: once(el) }); return; }
          gsap.fromTo(el, { clipPath: 'inset(-30% 100% -50% -5%)', x: -10 },
            { clipPath: 'inset(-30% -5% -50% -5%)', x: 0, duration: 1.4, delay: 0.45, ease: 'power2.inOut', clearProps: 'clipPath,transform', scrollTrigger: once(el) });
        });
        /* Parágrafos grandes: sobem inteiros (sem máscara por linha, que cortava letras no iPhone) */
        gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
          gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: EASE, clearProps: 'transform', scrollTrigger: once(el, 'top 85%') });
        });
        /* Subidas suaves */
        gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
          const group = el.closest('[data-rise-group]');
          const sibs = group ? Array.from(group.querySelectorAll(':scope [data-rise]')) : [el];
          const i = Math.max(0, sibs.indexOf(el));
          gsap.fromTo(el, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: EASE, delay: Math.min(i, 6) * 0.08, scrollTrigger: once(group ?? el) });
        });
        /* Fio de ouro */
        gsap.utils.toArray<HTMLElement>('[data-fio]').forEach((el) => {
          const tlf = gsap.timeline({ scrollTrigger: once(el, 'top 90%') });
          tlf.fromTo(el.querySelectorAll('.fio-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.inOut' })
            .fromTo(el.querySelector('.fio-gem'), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(2)' }, 0.3);
        });
        /* Espelhos das seções: a foto assenta dentro da moldura */
        gsap.utils.toArray<HTMLElement>('[data-mirror]').forEach((el) => {
          const img = el.querySelector('img, iframe');
          const tlm = gsap.timeline({ scrollTrigger: once(el, 'top 85%') });
          tlm.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, ease: EASE });
          if (img) tlm.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2, ease: EASE, clearProps: 'transform' }, 0);
          const sheen = el.querySelector('.mirror-sheen');
          if (sheen) tlm.fromTo(sheen, { xPercent: -140 }, { xPercent: 140, duration: 1.6, ease: 'power2.inOut' }, 0.4);
        });
        /* Carta: a linha dourada corre e o número entra */
        gsap.utils.toArray<HTMLElement>('[data-carta]').forEach((el) => {
          const t = gsap.timeline({ scrollTrigger: once(el, 'top 90%') });
          t.fromTo(el.querySelector('.carta-line'), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: 'power3.inOut' })
            .fromTo(el.querySelector('.carta-num'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: EASE }, 0.15)
            .fromTo(el.querySelectorAll('.carta-name, .carta-text, .carta-actions'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: EASE, stagger: 0.07 }, 0.25);
        });
        /* Cinco vagas de porcelana */
        const seats = document.querySelector('[data-seats]');
        if (seats) {
          const t = gsap.timeline({ scrollTrigger: once(seats, 'top 80%') });
          t.fromTo(seats.querySelectorAll('.seat'), { y: 40, scale: 0.7, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'back.out(1.6)', stagger: 0.12 })
            .fromTo(seats.querySelectorAll('.seat-glaze'), { xPercent: -120 }, { xPercent: 120, duration: 1.2, ease: 'power2.inOut', stagger: 0.12 }, 0.5)
            .fromTo(seats.querySelector('.seats-cap'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: EASE }, 0.6);
        }
        /* Clube: o ano se preenche, um mês de cada vez */
        const year = document.querySelector('[data-year]');
        if (year) {
          const t = gsap.timeline({ scrollTrigger: once(year, 'top 82%') });
          t.fromTo(year.querySelector('.year-line'), { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut' })
            .fromTo(year.querySelectorAll('.month-fill'), { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.17 }, 0.15)
            .fromTo(year.querySelectorAll('.month-name'), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE, stagger: 0.17 }, 0.2);
        }
        /* Vale-presente: o cartão chega girando de leve */
        const card = document.querySelector('[data-gcard] .gcard');
        if (card) gsap.fromTo(card, { rotationY: -24, rotationX: 8, y: 60, opacity: 0 },
          { rotationY: 0, rotationX: 0, y: 0, opacity: 1, duration: 1.8, ease: EASE, scrollTrigger: once(card, 'top 85%') });

        ScrollTrigger.refresh();
      }, root);
    };

    let started = false;
    const go = () => { if (!started) { started = true; run(); } };
    (document.fonts?.ready ?? Promise.resolve()).then(go);
    const fallback = setTimeout(go, 1500);
    return () => { clearTimeout(fallback); ctx?.revert(); };
  }, { scope: root });

  return (
    <div ref={root}>
      <a className="skip" href="#rituais">Pular para os cuidados</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Rituals />
        <Porcelain />
        <DaySpa />
        <Club />
        <Gift />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatCta />
      <PreviewBadge />
    </div>
  );
}
