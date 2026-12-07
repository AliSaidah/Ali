import { useEffect, useState } from 'react';
import { startLenis, ScrollTrigger, SplitText, gsap, useGSAP, reducedMotion } from './lib/motion';
import { Nav, PreviewBadge, FloatCta } from './components/Chrome';
import { Intro } from './components/Intro';
import { Hero, About, Protocols, Treatments, Summer, Specialist, Contact, Faq, Footer } from './components/Sections';

export default function App() {
  const [fonts, setFonts] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual'; window.scrollTo(0, 0); startLenis();
    const t = setTimeout(() => setFonts(true), 2000);
    document.fonts.ready.then(() => { clearTimeout(t); setFonts(true); });
    return () => clearTimeout(t);
  }, []);

  useGSAP(() => {
    if (!fonts) return;
    const float = ScrollTrigger.create({ trigger: '.hero', start: 'bottom 70%', end: 'max', toggleClass: { targets: document.documentElement, className: 'show-float' } });
    if (reducedMotion) return () => float.kill();
    const once = (trigger: Element, start = 'top 86%') => ({ trigger, start, toggleActions: 'play none none none' }) as const;

    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'words', mask: 'words' });
      gsap.fromTo(s.words, { yPercent: 115 }, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: 0.06, scrollTrigger: once(el) });
    });
    // No toque (iPhone) nada de máscara por linha: corta acentos e trava a rolagem.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
      if (touch) {
        gsap.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: once(el, 'top 85%') });
        return;
      }
      const s = SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (self) =>
        gsap.fromTo(self.lines, { yPercent: 105 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.09, scrollTrigger: once(el, 'top 80%') }) });
      void s;
    });
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: once(el, 'top 90%') });
    });
    // fotos sobem como um tecido sendo puxado
    gsap.utils.toArray<HTMLElement>('[data-unfold]').forEach((el) => {
      const st = once(el, 'top 82%');
      gsap.fromTo(el.querySelector('.unfold-in'), { yPercent: 101 }, { yPercent: 0, duration: 1.5, ease: 'expo.inOut', scrollTrigger: st });
      gsap.fromTo(el.querySelector('img'), { yPercent: -60, scale: 1.18 }, { yPercent: 0, scale: 1, duration: 1.5, ease: 'expo.inOut', scrollTrigger: st });
    });
    gsap.utils.toArray<SVGPathElement>('.eyebrow path').forEach((p) => {
      gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: once(p) });
    });
    gsap.fromTo('.spec-mono', { autoAlpha: 0, rotate: -6, y: 40 }, { autoAlpha: 1, rotate: 0, y: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: once(document.querySelector('.spec')!, 'top 60%') });
    gsap.fromTo('.contour-mono', { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: once(document.querySelector('.contour')!, 'top 70%') });

    gsap.fromTo('.wall-sheen', { xPercent: -120 }, { xPercent: 460, duration: 2.8, ease: 'power2.inOut', scrollTrigger: once(document.querySelector('.wall')!, 'top 55%') });

    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); float.kill(); };
  }, { dependencies: [fonts] });

  return (
    <>
      <a className="skip" href="#protocolos">Pular para os protocolos</a>
      <Nav />
      {fonts && (
        <>
          <main>
            <Hero ready={ready} />
            <About />
            <Protocols />
            <Treatments />
            <Summer />
            <Specialist />
            <Faq />
            <Contact />
          </main>
          <Footer />
          <Intro onDone={() => setReady(true)} />
        </>
      )}
      <PreviewBadge />
      <FloatCta />
    </>
  );
}
