import { useEffect, useState } from 'react';
import { startLenis, getLenis, ScrollTrigger } from './lib/motion';
import { Nav, Hero, About, Cares, Team, Place, Faq, Closing, useReveals } from './components/Sections';
import { WhatsIcon } from './components/Monogram';
import { contact, preview, site } from './content';

function PreviewBadge() {
  if (!preview.enabled) return null;
  const href = preview.whatsapp
    ? `https://wa.me/${preview.whatsapp}?text=${encodeURIComponent(`Olá! Vi a prévia do site da clínica ${site.name} e tenho interesse.`)}`
    : null;
  return (
    <div className="preview-badge" role="note">
      <span className="preview-dot" aria-hidden="true" />
      <span className="preview-text">Prévia feita para você{preview.agency ? ` · ${preview.agency}` : ''}</span>
      {href && <a href={href} target="_blank" rel="noopener noreferrer">Quero este site</a>}
    </div>
  );
}

export default function App() {
  const [fonts, setFonts] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    startLenis();
    // SplitText precisa das fontes finais para medir as linhas corretamente.
    const t = setTimeout(() => setFonts(true), 2500);
    document.fonts.ready.then(() => { clearTimeout(t); setFonts(true); });
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!fonts) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [fonts]);

  useReveals(ready);

  useEffect(() => {
    if (!ready) return;
    getLenis()?.start();
    document.documentElement.classList.add('is-ready');
    // O botão flutuante só aparece depois que o topo sai da tela.
    const st = ScrollTrigger.create({
      trigger: '.hero', start: 'bottom 70%', end: 'max',
      toggleClass: { targets: document.documentElement, className: 'show-float' },
    });
    return () => st.kill();
  }, [ready]);

  return (
    <>
      <a className="skip" href="#clinica">Pular para o conteúdo</a>
      <Nav />
      <div className={fonts ? 'page' : 'page is-wait'}>
        {fonts && (
          <>
            <main>
              <Hero ready={ready} />
              <About />
              <Cares />
              <Team />
              <Place />
              <Faq />
            </main>
            <Closing />
          </>
        )}
      </div>
      <PreviewBadge />
      <a className="float-cta" href={contact.href} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
        <WhatsIcon /> Agendar
      </a>
    </>
  );
}
