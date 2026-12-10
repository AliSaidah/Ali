import { useEffect, useLayoutEffect, useRef } from 'react';
import { clinic, splitName, wa, treatments, preview } from './content';
import { gsap, useGSAP, startLenis, reducedMotion, EASE } from './lib/motion';
import luz from './assets/luz.jpg';
import frascos from './assets/frascos.jpg';
import folhas from './assets/folhas.svg';

const { prefix, main } = splitName(clinic.name);
const agendar = wa(`Olá! Vi o site da ${clinic.name} e gostaria de agendar uma avaliação.`);

/** Diminui a fonte do nome até caber em no máximo 2 linhas, sem estourar a largura. */
function useFitName(ref: React.RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '';
      let size = parseFloat(getComputedStyle(el).fontSize);
      const lh = 0.92;
      for (let i = 0; i < 40; i++) {
        const tooWide = el.scrollWidth > el.clientWidth + 1;
        const tooTall = el.scrollHeight > size * lh * 2.15;
        if (!tooWide && !tooTall) break;
        size *= 0.94;
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [ref]);
}

function Nome() {
  const ref = useRef<HTMLHeadingElement>(null);
  useFitName(ref);
  return (
    <h1 className="nome" aria-label={clinic.name}>
      {prefix && (
        <span className="nome__pre" aria-hidden>
          <span className="nome__fio" />
          <em>{prefix}</em>
        </span>
      )}
      <span className="nome__main" ref={ref} aria-hidden>
        {main.split(' ').map((w, i) => (
          <span className="nome__w" key={i}>
            {[...w].map((c, j) => (
              <span className="nome__c" key={j}>
                {c}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}

function Janela() {
  return (
    <figure className="janela">
      <div className="janela__vidro">
        <img src={luz} alt="Mulher de olhos fechados, de perfil, sob luz natural" />
        <span className="janela__luz" aria-hidden />
        <span className="janela__folhas" aria-hidden>
          <img src={folhas} alt="" />
        </span>
      </div>
      <span className="janela__caixilho" aria-hidden>
        <i className="v" />
        <i className="h" />
      </span>
      <span className="janela__folha janela__folha--e" aria-hidden />
      <span className="janela__folha janela__folha--d" aria-hidden />
      <figcaption>
        <span>Sala de atendimento</span>
        <span>luz do dia</span>
      </figcaption>
    </figure>
  );
}

function Topo() {
  return (
    <header className="topo">
      <a className="topo__marca" href="#inicio">
        {clinic.name}
      </a>
      <nav className="topo__nav" aria-label="Seções">
        <a href="#tratamentos">Tratamentos</a>
        <a href="#clinica">A clínica</a>
        <a href="#duvidas">Dúvidas</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="botao botao--linha topo__cta" href={agendar} target="_blank" rel="noopener">
        Agendar
      </a>
    </header>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.to('.janela__folha--e', { scaleX: 0, duration: 1.6, ease: 'power3.inOut' }, 0.15)
        .to('.janela__folha--d', { scaleX: 0, duration: 1.6, ease: 'power3.inOut' }, 0.15)
        .from('.janela__vidro img:first-child', { scale: 1.18, duration: 2.4 }, 0.15)
        .from('.feixe', { opacity: 0, duration: 2.2, ease: 'sine.out' }, 0.9)
        .from('.hero__eyebrow', { y: 16, opacity: 0, duration: 1 }, 0.35)
        .from('.nome__fio', { scaleX: 0, transformOrigin: 'left', duration: 1 }, 0.45)
        .from('.nome__pre em', { y: 24, opacity: 0, duration: 1 }, 0.5)
        .from('.nome__c', { yPercent: 105, duration: 1.3, stagger: 0.045 }, 0.6)
        .from('.hero__lead, .hero__acoes, .hero__meta > *', { y: 22, opacity: 0, duration: 1.1, stagger: 0.08 }, 1.1)
        .from('.janela figcaption', { opacity: 0, duration: 1 }, 1.6)
        .add(() => root.current?.classList.add('is-in'));
    },
    { scope: root },
  );

  return (
    <section className="hero" id="inicio" ref={root}>
      <span className="feixe feixe--1" aria-hidden />
      <span className="feixe feixe--2" aria-hidden />
      <span className="hero__folhas" aria-hidden>
        <img src={folhas} alt="" />
      </span>

      <div className="hero__texto">
        <p className="hero__eyebrow">
          Estética facial e corporal <span>·</span> <i className="cidade">{clinic.city}</i>
        </p>
        <Nome />
        <p className="hero__lead">
          Cuidado estético com calma, técnica e escuta. Cada plano começa por uma conversa sobre
          você — e só segue quando fizer sentido para você.
        </p>
        <div className="hero__acoes">
          <a className="botao botao--cheio" href={agendar} target="_blank" rel="noopener">
            <WhatsIcon />
            Agendar avaliação
          </a>
          <a className="botao botao--texto" href="#tratamentos">
            Ver tratamentos <span aria-hidden>↓</span>
          </a>
        </div>
        <ul className="hero__meta">
          <li>
            <b>Avaliação</b> antes de qualquer procedimento
          </li>
          <li>
            <b>Profissionais</b> com registro no conselho
          </li>
          <li>
            <b>Hora marcada</b> pelo WhatsApp
          </li>
        </ul>
      </div>

      <Janela />
    </section>
  );
}

function Tratamentos() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.from('.trat__item', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: EASE,
        stagger: 0.08,
        scrollTrigger: { trigger: '.trat__lista', start: 'top 80%' },
      });
    },
    { scope: root },
  );
  return (
    <section className="trat" id="tratamentos" ref={root}>
      <div className="trat__foto">
        <img src={frascos} alt="Frascos de cosméticos sobre fundo claro" loading="lazy" />
        <span className="trat__folhas" aria-hidden>
          <img src={folhas} alt="" />
        </span>
      </div>
      <div className="trat__corpo">
        <p className="rotulo">Tratamentos</p>
        <h2 className="titulo">
          Um plano para <em>cada pele</em>, no tempo dela.
        </h2>
        <ol className="trat__lista">
          {treatments.map((t) => (
            <li className="trat__item" key={t.n}>
              <a href={wa(`Olá! Gostaria de saber mais sobre ${t.name.toLowerCase()} na ${clinic.name}.`)} target="_blank" rel="noopener">
                <span className="trat__n">{t.n}</span>
                <span className="trat__nome">{t.name}</span>
                <span className="trat__txt">{t.text}</span>
                <span className="trat__seta" aria-hidden>
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

function Previa() {
  if (!preview.enabled) return null;
  const msg = `Olá! Vi a prévia do site da ${clinic.name} e quero este site.`;
  return (
    <aside className="previa" aria-label="Prévia">
      <span className="previa__selo">
        Prévia feita para <b>{clinic.name}</b>
      </span>
      <a href={`https://wa.me/${preview.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">
        Quero este site
      </a>
    </aside>
  );
}

export default function App() {
  useEffect(() => {
    startLenis();
    document.title = `${clinic.name} · Estética facial e corporal em ${clinic.city}`;
  }, []);
  return (
    <>
      <Topo />
      <main>
        <Hero />
        <Tratamentos />
      </main>
      <a className="flutuante" href={agendar} target="_blank" rel="noopener" aria-label="Agendar pelo WhatsApp">
        <WhatsIcon />
      </a>
      <Previa />
    </>
  );
}
