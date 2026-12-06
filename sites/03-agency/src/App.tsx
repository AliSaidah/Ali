import { useEffect, useState } from 'react';
import { startLenis, ScrollTrigger, SplitText, gsap, useGSAP, reducedMotion } from './lib/motion';
import { Nav, Arrow } from './components/Chrome';
import { Footer } from './components/Sections';
import Home from './pages/Home';
import { Servico, Segmento, Como, ExemploPage, Perguntas, Contato, NotFound } from './pages/Inner';
import { BlogIndex, PostPage } from './pages/Blog';
import { contact } from './content';
import type { Route } from './routes';

function Page({ route }: { route: Route }) {
  switch (route.page) {
    case 'home': return <Home />;
    case 'servico': return <Servico />;
    case 'segmento': return <Segmento s={route.segment!} />;
    case 'como': return <Como />;
    case 'exemplo': return <ExemploPage />;
    case 'perguntas': return <Perguntas />;
    case 'blog': return <BlogIndex />;
    case 'post': return <PostPage post={route.post!} />;
    case 'contato': return <Contato />;
    default: return <NotFound />;
  }
}

export default function App({ route }: { route: Route }) {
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

  // Botões de vidro: o brilho segue o mouse (só com mouse; nada roda na rolagem).
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.btn, .nav-cta');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);

  // Títulos [data-split] sobem palavra por palavra; blocos [data-fade] sobem e aparecem.
  // Tudo é preparado só quando chega perto da tela (nada de trabalho pesado ao abrir a página).
  useGSAP(() => {
    if (!fonts) return;
    (window as unknown as { __03?: boolean }).__03 = true;
    document.documentElement.classList.add('is-ready');
    const top = document.querySelector('[data-top]');
    const float = ScrollTrigger.create({
      trigger: top, start: 'bottom 70%', end: 'max',
      toggleClass: { targets: document.documentElement, className: 'show-float' },
    });
    const solid = ScrollTrigger.create({
      trigger: top, start: 'bottom 72px', end: 'max',
      toggleClass: { targets: '.nav-wrap', className: 'is-solid' },
    });
    if (reducedMotion) return () => { float.kill(); solid.kill(); };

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
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Nav current={route.path} />
      <main id="conteudo" className={`page page--${route.page}`}>
        <Page route={route} />
      </main>
      <Footer />
      <a className="float-cta" href={contact.href} target="_blank" rel="noopener noreferrer">
        Prévia grátis <Arrow />
      </a>
    </>
  );
}
