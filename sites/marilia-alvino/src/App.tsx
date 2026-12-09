import { useEffect, useState } from 'react';
import { startLenis, gsap, ScrollTrigger, reducedMotion } from './lib/motion';
import { Nav, PreviewBadge, FloatCta } from './components/Chrome';
import { Hero, Manifesto, Services } from './components/Top';
import { Specialty, About, Faq, Contact, Footer } from './components/Bottom';

if (!reducedMotion) document.documentElement.classList.add('motion');

export default function App() {
  const [fonts, setFonts] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    startLenis();
    // SplitText mede o texto: esperar as fontes finais.
    const t = setTimeout(() => setFonts(true), 2500);
    Promise.all([
      document.fonts.load('400 40px Italiana', 'ÉÍ'),
      document.fonts.load('400 30px Corinthia'),
      document.fonts.load('400 16px "Hanken Grotesk"'),
      document.fonts.load('600 16px "Hanken Grotesk"'),
    ]).catch(() => {}).then(() => document.fonts.ready).then(() => { clearTimeout(t); setFonts(true); });
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!fonts) return;
    document.documentElement.classList.add('is-ready');
    const batch = reducedMotion ? [] : ScrollTrigger.batch('.rv', {
      start: 'top 88%', once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true }),
    });
    // O botão flutuante e o selo da prévia aparecem depois que o topo sai da tela.
    const st = ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 70%', end: 'max',
      toggleClass: { targets: document.documentElement, className: 'show-float' },
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); st.kill(); batch.forEach((b) => b.kill()); };
  }, [fonts]);

  return (
    <>
      <a className="skip" href="#cuidados">Pular para o conteúdo</a>
      {fonts && (
        <>
          <Nav />
          <main>
            <Hero />
            <Manifesto />
            <Services />
            <Specialty />
            <About />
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
