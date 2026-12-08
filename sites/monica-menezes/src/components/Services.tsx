import { useRef } from 'react';
import { zones, serviceHref, type Zone } from '../content';
import { useGSAP, gsap, reducedMotion } from '../lib/motion';
import { revealIn } from '../lib/reveal';
import { Brow, Arrow } from './Brand';

// Desenhos de traço fino de cada área do rosto (desenhados ao entrar na tela).
function Glyph({ kind }: { kind: Zone['glyph'] }) {
  if (kind === 'brow') return <div className="glyph glyph--brow" data-draw><Brow count={70} seed={11} /></div>;
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round' as const, pathLength: 1 };
  return (
    <svg className="glyph" viewBox="0 0 140 90" aria-hidden="true" data-draw>
      {kind === 'eye' && (
        <>
          <path {...common} d="M10 48C34 18 92 12 130 44" />
          <path {...common} d="M10 48C40 74 96 76 130 44" />
          <circle {...common} cx="70" cy="46" r="17" />
          <circle {...common} cx="70" cy="46" r="6" />
          <path {...common} d="M30 31l-6-9M46 23l-3-10M62 19l-1-11M78 19l2-11M94 23l5-10M110 30l7-8" />
        </>
      )}
      {kind === 'lips' && (
        <>
          <path {...common} d="M12 46C30 40 44 24 58 28 64 30 67 34 70 34 73 34 76 30 82 28 96 24 110 40 128 46" />
          <path {...common} d="M12 46C40 50 100 50 128 46" />
          <path {...common} d="M12 46C34 70 52 76 70 76 88 76 106 70 128 46" />
        </>
      )}
      {kind === 'face' && (
        <>
          <path {...common} d="M70 4C40 4 30 26 31 48 32 70 50 86 70 86 90 86 108 70 109 48 110 26 100 4 70 4Z" />
          <path {...common} d="M42 34C48 29 56 29 61 32M79 32C84 29 92 29 98 34" />
          <path {...common} d="M70 38V56C70 59 74 60 76 59" />
          <path {...common} d="M60 68C66 71 74 71 80 68" />
        </>
      )}
    </svg>
  );
}

export function Services() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    revealIn(root.current!);
    if (reducedMotion) return;
    gsap.utils.toArray<HTMLElement>('.zone').forEach((z) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: z, start: 'top 82%', once: true } });
      tl.fromTo(z.querySelector('.zone-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut' })
        .fromTo(z.querySelector('.zone-num'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', clearProps: 'transform' }, 0.2)
        .fromTo(z.querySelectorAll('.svc'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }, 0.35);
    });
  }, { scope: root });

  return (
    <section ref={root} className="services" id="servicos" aria-labelledby="servicos-t">
      <div className="wrap">
        <header className="services-head">
          <p className="kicker" data-reveal>Serviços</p>
          <h2 id="servicos-t" className="h2" data-split>Cada detalhe do <em>olhar</em>, e o rosto em volta.</h2>
          <p className="lede" data-reveal>Procedimentos de micropigmentação e estética facial, sempre com avaliação antes. Toque em um serviço para conversar com a Mônica no WhatsApp.</p>
        </header>

        <div className="zones">
          {zones.map((z) => (
            <article key={z.id} className="zone" id={z.id} aria-labelledby={`${z.id}-t`}>
              <span className="zone-rule" aria-hidden="true" />
              <div className="zone-side">
                <span className="zone-num" aria-hidden="true">{z.numeral}</span>
                <Glyph kind={z.glyph} />
              </div>
              <div className="zone-intro">
                <h3 id={`${z.id}-t`} className="zone-title">{z.title}</h3>
                <p className="zone-lede">{z.lede}</p>
              </div>
              <ul className="zone-list">
                {z.services.map((s) => (
                  <li key={s.name} className="svc">
                    <a href={serviceHref(s.name)} target="_blank" rel="noopener noreferrer">
                      <span className="svc-name">{s.name}<Arrow /></span>
                      <span className="svc-text">{s.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
