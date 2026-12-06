import { useEffect, useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { pains, offer, hero, contact, wa, example } from '../content';
import exDesktop from '../assets/exemplo-site-desktop.webp';
import exPhone from '../assets/exemplo-site-celular.webp';
import { Arrow, Dot } from './Chrome';
import { Check } from './Hero';

/* ---------- A dor: "Sua clínica ainda depende só do Instagram?" ---------- */
export function Pains() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.pain', { autoAlpha: 0, y: 40 }, {
      autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.pain-grid', start: 'top 82%', toggleActions: 'play none none none' },
    });
  }, { scope: ref });
  return (
    <section ref={ref} className="pains" id="por-que">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-fade>O problema</p>
          <h2 className="title" data-split>Sua clínica ainda depende só do <span className="nw"><em>Instagram</em>?</span></h2>
        </div>
        <ol className="pain-grid">
          {pains.map((p, i) => (
            <li key={p.title} className="pain">
              <span className="pain-num">0{i + 1}</span>
              <h3 className="pain-title">{p.title}</h3>
              <p className="pain-text">{p.text}</p>
            </li>
          ))}
        </ol>
        <p className="pains-answer" data-fade>A 03 resolve isso com um site feito só para clínicas de estética<Dot /></p>
      </div>
    </section>
  );
}

/* ---------- Antes e depois da presença online (do site, nunca de paciente) ---------- */
export function BeforeAfter() {
  const ref = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const setPos = (v: number) => box.current?.style.setProperty('--p', String(v));

  // Ao entrar na tela, a divisória passeia uma vez para mostrar que dá para arrastar.
  useGSAP(() => {
    if (reducedMotion) return;
    const o = { v: 50 };
    tl.current = gsap.timeline({ scrollTrigger: { trigger: box.current, start: 'top 70%', toggleActions: 'play none none none' } })
      .to(o, { v: 82, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
      .to(o, { v: 18, duration: 1.4, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
      .to(o, { v: 50, duration: 1, ease: 'power2.inOut', onUpdate: () => setPos(o.v) });
  }, { scope: ref });

  return (
    <section ref={ref} className="ba" id="antes-depois">
      <div className="wrap">
        <div className="sec-head sec-head--split">
          <div>
            <p className="eyebrow" data-fade>Antes e depois</p>
            <h2 className="title" data-split>Do link da bio para um site à altura da sua <span className="nw"><em>clínica</em><Dot /></span></h2>
          </div>
          <p className="body" data-fade>Arraste a divisória. De um lado, o link genérico que quase toda clínica usa. Do outro, um site da 03, com página para cada procedimento e agendamento em um toque.</p>
        </div>

        <div ref={box} className="ba-box" style={{ '--p': 50 } as React.CSSProperties}>
          {/* Depois: site da 03 */}
          <div className="ba-after" aria-hidden="true">
            <div className="ba-site">
              <div className="ba-nav"><b>Clínica Aurora</b><span><i /><i /><i /></span></div>
              <div className="ba-hero">
                <p className="ba-kicker">Harmonização · Skincare · Corporal</p>
                <p className="ba-title">Clínica Aurora</p>
                <p className="ba-line">Beleza com assinatura.</p>
                <span className="ba-btn">Agendar avaliação</span>
              </div>
              <div className="ba-cards">
                {['Harmonização facial', 'Skinbooster', 'Bioestimulador'].map((t) => <span key={t}>{t}<Arrow /></span>)}
              </div>
              <span className="ba-google"><Check /> Encontrada no Google</span>
            </div>
            <span className="ba-tag ba-tag--after">Depois · site da 03</span>
          </div>
          {/* Antes: link da bio */}
          <div className="ba-before" aria-hidden="true">
            <div className="ba-before-in">
              <div className="ba-bio">
                <span className="ba-avatar">CA</span>
                <b>@clinicaaurora</b>
                {['WhatsApp', 'Instagram', 'Procedimentos', 'Localização', 'Agende aqui'].map((t) => <span key={t} className="ba-link">{t}</span>)}
              </div>
              <span className="ba-tag">Antes · link da bio</span>
            </div>
          </div>
          <span className="ba-line-v" aria-hidden="true" />
          <span className="ba-handle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <input
            className="ba-range" type="range" min={0} max={100} defaultValue={50}
            aria-label="Comparar o antes (link da bio) e o depois (site da 03)"
            onInput={(e) => { tl.current?.kill(); setPos(Number((e.target as HTMLInputElement).value)); }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Garantia: prévia grátis no mesmo dia, só paga se aprovar ---------- */
export function Offer() {
  return (
    <section className="offer" id="previa">
      <div className="wrap offer-grid">
        <div>
          <h2 className="offer-title" data-split>{offer.title}</h2>
          <p className="offer-sub" data-fade>{offer.sub}</p>
        </div>
        <div className="offer-side" data-fade>
          <p>{offer.text}</p>
          <ul className="offer-list">{hero.promises.map((t) => <li key={t}><Check />{t}</li>)}</ul>
          <div className="offer-actions">
            <a className="btn btn--white btn--lg" href={contact.href} target="_blank" rel="noopener noreferrer">Quero minha prévia grátis <Arrow /></a>
            <a className="link-under" href={wa('Olá! Vim pelo site da 03 Agency e gostaria de um orçamento para o site da minha clínica.')} target="_blank" rel="noopener noreferrer">Pedir orçamento</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Exemplo de um site nosso ---------- */
export function Example({ bare = false }: { bare?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-on', e.isIntersecting), { rootMargin: '100px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className={`example${bare ? ' example--bare' : ''}`} id="exemplo">
      <div className="wrap">
        {!bare && <div className="sec-head sec-head--split">
          <div>
            <p className="eyebrow" data-fade>Exemplo de um site nosso</p>
            <h2 className="title" data-split>{example.title}<Dot /></h2>
          </div>
          <p className="body" data-fade>Esse é o nível de site que a sua clínica recebe. Passe o mouse para pausar a rolagem.</p>
        </div>}
        <div ref={stage} className="ex-stage" data-fade>
          <div className="ex-browser">
            <div className="ex-bar"><i /><i /><i /><span>www.clinicaaurora.com.br</span></div>
            <span className="ex-tag">Exemplo real</span>
            <div className="ex-screen"><img src={exDesktop} alt="Página inicial de um site de clínica feito pela 03, versão de computador" width={1000} height={6684} loading="lazy" /></div>
          </div>
          <div className="ex-phone" aria-hidden="true">
            <div className="ex-screen"><img src={exPhone} alt="" width={560} height={12679} loading="lazy" /></div>
          </div>
        </div>
        <div className="ex-foot" data-fade>
          <p>{example.note}{!bare && <> <a className="link-under" href="/exemplo/">Ver detalhes do exemplo</a></>}</p>
          <a className="btn btn--violet" href={wa('Olá! Vi o exemplo no site da 03 Agency e quero um site assim para a minha clínica.')} target="_blank" rel="noopener noreferrer">Quero um site assim <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
