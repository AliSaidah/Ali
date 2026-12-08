import { useEffect, useState } from 'react';
import { startLenis, ScrollTrigger, useGSAP } from './lib/motion';
import { Nav, PreviewBadge, FloatCta } from './components/Chrome';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Method } from './components/Method';
import { About } from './components/About';
import { Faq, Contact, Footer } from './components/Contact';

// O site é montado por partes. Para conferir uma parte sozinha: ?parte=hero | servicos | desenho | monica | contato
const parts: Record<string, () => JSX.Element> = {
  hero: Hero,
  servicos: Services,
  desenho: Method,
  monica: About,
  contato: () => <><Faq /><Contact /></>,
};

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
    const float = ScrollTrigger.create({ trigger: 'main', start: () => `top+=${window.innerHeight * 0.7} top`, end: 'max', toggleClass: { targets: document.documentElement, className: 'show-float' } });
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(id); float.kill(); };
  }, { dependencies: [fonts] });

  const only = new URLSearchParams(location.search).get('parte');
  const list = only && parts[only] ? [parts[only]] : Object.values(parts);
  return (
    <>
      <a className="skip" href="#servicos">Pular para os serviços</a>
      <Nav />
      {fonts && (
        <>
          <main>{list.map((P, i) => <P key={i} />)}</main>
          <Footer />
        </>
      )}
      <PreviewBadge />
      <FloatCta />
    </>
  );
}
