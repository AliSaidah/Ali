import { useEffect, useState } from 'react';
import { startLenis, gsap, ScrollTrigger, reducedMotion } from './lib/motion';
import { Nav, PreviewBadge, FloatCta } from './components/Chrome';
import { Hero, How, Areas } from './components/Top';
import { Natal, Unit, Faq, Contact, Footer } from './components/Bottom';

if (!reducedMotion) document.documentElement.classList.add('motion');

export default function App() {
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    startLenis();
    // As animações medem o texto: esperar as fontes finais.
    const t = setTimeout(() => setFonts(true), 2500);
    Promise.all([
      document.fonts.load('300 80px "Bricolage Grotesque"', 'ÇÃ'),
      document.fonts.load('700 80px "Bricolage Grotesque"'),
      document.fonts.load('400 16px Figtree'),
      document.fonts.load('600 16px Figtree'),
    ]).catch(() => {}).then(() => document.fonts.ready).then(() => { clearTimeout(t); setFonts(true); });
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!fonts) return;
    document.documentElement.classList.add('is-ready');
    const batch = reducedMotion ? [] : ScrollTrigger.batch('.rv', {
      start: 'top 88%', once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true, clearProps: 'transform' }),
    });
    // O botão flutuante aparece depois que o topo sai da tela.
    const st = ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 70%', end: 'max',
      toggleClass: { targets: document.documentElement, className: 'show-float' },
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); st.kill(); batch.forEach((b) => b.kill()); };
  }, [fonts]);

  return (
    <>
      <a className="skip" href="#como-funciona">Pular para o conteúdo</a>
      {fonts && (
        <>
          <Nav />
          <main>
            <Hero />
            <How />
            <Areas />
            <Natal />
            <Unit />
            <Faq />
            <Contact />
          </main>
          <Footer />
          <FloatCta />
        </>
      )}
      <PreviewBadge />
    </>
  );
}
