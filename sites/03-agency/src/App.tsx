import { useEffect, useState } from 'react';
import { startLenis, ScrollTrigger, SplitText, gsap, useGSAP, reducedMotion } from './lib/motion';
import { Nav, Arrow } from './components/Chrome';
import { Hero } from './components/Hero';
import { Builder } from './components/Builder';
import { Included, Faq, Final, Footer } from './components/Sections';
import { Pains, BeforeAfter, Offer, Example } from './components/Sell';
import { contact } from './content';

export default function App() {
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    startLenis();
    // SplitText precisa das fontes finais para medir as linhas corretamente.
    const t = setTimeout(() => setFonts(true), 2500);
    document.fonts.ready.then(() => { clearTimeout(t); setFonts(true); });
    return () => clearTimeout(t);
  }, []);

  // Títulos de seção sobem palavra por palavra (com máscara); textos marcados com data-fade sobem e aparecem.
  useGSAP(() => {
    if (!fonts) return;
    (window as unknown as { __03?: boolean }).__03 = true;
    document.documentElement.classList.add('is-ready');
    const float = ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 70%', end: 'max',
      toggleClass: { targets: document.documentElement, className: 'show-float' },
    });
    // Barra do menu sólida (cor de papel) depois que o topo azul sai da tela.
    const solid = ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 72px', end: 'max',
      toggleClass: { targets: '.nav-wrap', className: 'is-solid' },
    });
    if (reducedMotion) return () => { float.kill(); solid.kill(); };

    // Cada título só é dividido em palavras quando está chegando na tela
    // (antes tudo era preparado de uma vez ao abrir, o que travava a página por ~1 s).
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        if (el.hasAttribute('data-split')) {
          const split = SplitText.create(el, { type: 'words', mask: 'words', aria: 'none' });
          gsap.set(el, { opacity: 1 });
          gsap.fromTo(split.words, { yPercent: 110 }, {
            yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06,
            onComplete: () => split.revert(), // volta ao texto normal: nada de máscara durante a rolagem
          });
          const dot = el.querySelector('.vdot');
          if (dot) gsap.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(3)', delay: 0.15 + split.words.length * 0.06 });
        } else {
          gsap.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', clearProps: 'transform' });
        }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-split], [data-fade]').forEach((el) => io.observe(el));
    return () => { io.disconnect(); float.kill(); solid.kill(); };
  }, { dependencies: [fonts] });

  return (
    <>
      <a className="skip" href="#experimente">Pular para o conteúdo</a>
      <Nav />
      <main>
        <Hero />
        <Pains />
        <BeforeAfter />
        <Example />
        <Builder />
        <Included />
        <Offer />
        <Faq />
        <Final />
      </main>
      <Footer />
      <a className="float-cta" href={contact.href} target="_blank" rel="noopener noreferrer">
        Prévia grátis <Arrow />
      </a>
    </>
  );
}
