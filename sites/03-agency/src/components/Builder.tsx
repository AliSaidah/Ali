import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { skins, demoSteps, wa } from '../content';
import { Arrow, Dot } from './Chrome';

const STEP_MS = 4200;

const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '') || 'suaclinica';

function Check() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Lock() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M5.5 7V5.2a2.5 2.5 0 015 0V7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
}

/* Momento uau (demonstração do conceito, não um construtor de sites).
   "Como funciona" em 3 passos, mostrado na própria telinha:
   1) a prévia aparece com o nome da clínica; 2) anotações de ajuste surgem sobre o site;
   3) o site vai ao ar (cadeado, domínio e o resultado no Google).
   Os passos avançam sozinhos enquanto a seção está na tela e ninguém mexeu. */
export function Builder() {
  const ref = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const skin = skins[idx];
  const shown = name.trim() || 'Sua Clínica';
  const domain = `${slug(name)}.com.br`;
  const playing = !touched && inView && !reducedMotion;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % demoSteps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step]);

  // Entrada da janela do navegador ao chegar na seção.
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.mock', { y: 70, rotateX: 12, autoAlpha: 0 }, {
      y: 0, rotateX: 0, autoAlpha: 1, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: '.b-stage', start: 'top 82%', toggleActions: 'play none none none' },
    });
  }, { scope: ref });

  // Troca de estilo: os elementos do mini-site entram em sequência.
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.mock-page > :not(.mock-layer)', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', overwrite: true });
  }, { scope: ref, dependencies: [idx] });

  // Troca de passo: as marcas do passo atual surgem.
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo(`.mock-layer--${step} > *`, { autoAlpha: 0, scale: 0.6, y: 10 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.14, ease: 'back.out(2)', overwrite: true });
    if (step === 2) gsap.fromTo('.serp', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.2 });
  }, { scope: ref, dependencies: [step] });

  const pickSkin = (i: number) => { setTouched(true); setIdx(i); };
  const pickStep = (i: number) => { setTouched(true); setStep(i); };
  const fit = Math.min(1, 10 / Math.max(shown.length, 4));
  const href = wa(`Olá! Vim pelo site da 03 Agency e quero uma prévia de verdade do site ${name.trim() ? `da ${name.trim()}` : 'da minha clínica'}. Na demonstração, gostei do estilo ${skin.label}.`);

  return (
    <section ref={ref} className="builder" id="experimente">
      <div className="wrap builder-grid">
        <div className="b-head">
          <p className="eyebrow" data-fade>Demonstração · Como funciona</p>
          <h2 className="title" data-split>Veja como funciona a <span className="nw"><em>prévia</em><Dot /></span></h2>
          <p className="body" data-fade>Isto é só uma demonstração do conceito: digite o nome da sua clínica e acompanhe os 3 passos. O site de verdade é criado pela 03, do zero, e você recebe o link para ver.</p>
        </div>

        <div className="b-controls" data-fade>
          <label className="field">
            <span className="field-label">Teste com o nome da sua clínica</span>
            <input
              type="text" value={name} maxLength={28} placeholder="Ex.: Clínica Aurora" autoComplete="organization"
              onChange={(e) => { setName(e.target.value); setTouched(true); setStep(0); }}
            />
          </label>
          <div className="chips" role="radiogroup" aria-label="Estilo do site">
            {skins.map((s, i) => (
              <button key={s.id} type="button" role="radio" aria-checked={i === idx} className={`chip${i === idx ? ' is-active' : ''}`} onClick={() => pickSkin(i)}>
                <span className="chip-num">0{i + 1}</span>
                <span className="chip-name">{s.label}</span>
                <span className="chip-seg">{s.segment}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="b-stage">
          <div className={`mock skin-${skin.id} is-step-${step}`} style={{ '--fit': fit } as React.CSSProperties} aria-label={`Demonstração do estilo ${skin.label} com o nome ${shown}, passo ${step + 1}: ${demoSteps[step].title}`} role="img">
            <div className="mock-bar">
              <i /><i /><i />
              <span className="mock-url">{step === 2 && <Lock />}{step === 2 ? `www.${domain}` : `previa.03agency/${slug(name)}`}</span>
              <span className={`mock-tag${step === 2 ? ' mock-tag--live' : ''}`}>{step === 2 ? 'No ar' : 'Demonstração'}</span>
            </div>
            <div className="mock-page">
              <div className="mock-nav">
                <b className="mock-logo">{shown}</b>
                <span className="mock-links"><i /><i /><i /></span>
              </div>
              <div className="mock-art">{skin.id === 'integra' && <><i /><i /><i /></>}</div>
              <div className="mock-hero">
                <p className="mock-kicker">{skin.kicker}</p>
                <p className="mock-title">{skin.id === 'linho' ? skin.line : shown}</p>
                {skin.id !== 'linho' && <p className="mock-line">{skin.line}</p>}
                <span className="mock-btn">{skin.cta}</span>
              </div>
              <div className="mock-cards"><i /><i /><i /></div>

              {/* Marcas de cada passo */}
              {step === 0 && (
                <div className="mock-layer mock-layer--0" aria-hidden="true">
                  <span className="toast"><Check /> Prévia pronta: {shown}</span>
                </div>
              )}
              {step === 1 && (
                <div className="mock-layer mock-layer--1" aria-hidden="true">
                  <span className="pin pin--a"><b>1</b>Trocar a foto do topo</span>
                  <span className="pin pin--b"><b>2</b>Incluir botox e bioestimulador</span>
                  <span className="pin pin--c"><b>3</b>Horário de sábado</span>
                </div>
              )}
              {step === 2 && (
                <div className="mock-layer mock-layer--2" aria-hidden="true">
                  <span className="toast toast--live"><span className="live-dot" /> {`www.${domain}`} no ar</span>
                </div>
              )}
            </div>
          </div>

          <div className="serp" aria-hidden={step !== 2} style={{ visibility: step === 2 ? 'visible' : 'hidden' }}>
            <span className="serp-url">{`www.${domain}`} › harmonizacao-facial</span>
            <span className="serp-title">{shown} · Harmonização facial e estética</span>
            <span className="serp-desc">Agende sua avaliação pelo WhatsApp. Procedimentos faciais e corporais com equipe especializada.</span>
          </div>

          <p className="b-note">
            <strong>São só exemplos.</strong> O tema do site da sua clínica a gente define com você, do jeito que você preferir.
            {skin.id === 'integra' && <> O estilo Integra é baseado num site que a 03 fez para uma clínica (sem o nome dela).</>}
          </p>

          <ol className="howto" aria-label="Como funciona">
            {demoSteps.map((s, i) => (
              <li key={s.title}>
                <button type="button" className={`howto-step${i === step ? ' is-active' : ''}`} aria-pressed={i === step} onClick={() => pickStep(i)}>
                  {i === step && playing && <span key={`f${step}`} className="howto-fill" aria-hidden="true" style={{ animationDuration: `${STEP_MS}ms` }} />}
                  <span className="howto-num">0{i + 1}</span>
                  <span className="howto-title">{s.title}</span>
                  <span className="howto-text">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="b-cta" data-fade>
          <a className="btn btn--violet" href={href} target="_blank" rel="noopener noreferrer">Quero a prévia da minha clínica <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
