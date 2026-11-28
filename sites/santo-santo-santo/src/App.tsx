import { useEffect, useState } from 'react';
import { startLenis, ScrollTrigger, SplitText, gsap, useGSAP, reducedMotion } from './lib/motion';
import { Nav, PreviewBadge, FloatCta } from './components/Chrome';
import { Hero, Benefits, BestSellers, Collections, Christmas, Mission, Contact, Footer } from './components/Sections';

export default function App() {
  const [fonts, setFonts] = useState(false);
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
    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'words', mask: 'words', aria: 'none' });
      gsap.fromTo(s.words, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none none' } });
    });
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' } });
    });
    gsap.fromTo('.pcard', { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 1, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.shelf', start: 'top 85%', toggleActions: 'play none none none' } });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); float.kill(); };
  }, { dependencies: [fonts] });

  return (
    <>
      <a className="skip" href="#favoritos">Pular para os produtos</a>
      <Nav />
      {fonts && (
        <>
          <main>
            <Hero /><Benefits /><BestSellers /><Collections /><Christmas /><Mission /><Contact />
          </main>
          <Footer />
        </>
      )}
      <PreviewBadge />
      <FloatCta />
    </>
  );
}
