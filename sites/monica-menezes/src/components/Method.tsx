import { useMemo, useRef } from 'react';
import { steps } from '../content';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { revealIn } from '../lib/reveal';
import { browHairs } from '../lib/brow';

// "O desenho vem antes do pigmento": o mapeamento da sobrancelha (linhas que partem da asa do nariz,
// passam pela pupila e marcam início, arco e cauda) é traçado na tela e, por fim, os fios aparecem.
const NOSE = { x: 124, y: 400 };
const MARKS = [
  { id: 'inicio', label: 'Início', n: '01', x: 116, y: 146, lx: 60, ly: 108 },
  { id: 'arco', label: 'Arco', n: '02', x: 344, y: 95, lx: 326, ly: 44 },
  { id: 'cauda', label: 'Cauda', n: '03', x: 492, y: 120, lx: 512, ly: 96 },
];

function BrowMap() {
  const hairs = useMemo(() => browHairs(160, 21), []);
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, pathLength: 1 } as const;
  return (
    <svg className="map" viewBox="0 0 600 430" role="img" aria-label="Mapeamento da sobrancelha: linhas que partem do nariz marcam o início, o arco e a cauda">
      {/* régua e guias */}
      <g className="map-guide">
        <path {...line} d="M30 146H580" />
        <path {...line} d="M30 95H580" />
        <path {...line} d="M20 20V420" />
        {Array.from({ length: 21 }, (_, i) => <path key={i} {...line} d={`M20 ${20 + i * 20}h${i % 5 === 0 ? 12 : 6}`} />)}
      </g>
      {/* olho */}
      <g className="map-eye">
        <path {...line} d="M156 214C198 172 318 166 382 208 332 248 210 252 156 214Z" />
        <circle {...line} cx="262" cy="210" r="25" />
        <circle {...line} cx="262" cy="210" r="8" />
      </g>
      {/* linhas de medição a partir da asa do nariz */}
      <g className="map-lines">
        {MARKS.map((m) => <path key={m.id} {...line} d={`M${NOSE.x} ${NOSE.y}L${m.x + (m.x - NOSE.x) * 0.12} ${m.y + (m.y - NOSE.y) * 0.12}`} />)}
        <path {...line} d="M104 418C110 396 124 392 140 400" />
      </g>
      {/* fios */}
      <g className="map-brow" transform="translate(100 60)" fill="none" stroke="var(--gold-light)" strokeLinecap="round">
        {hairs.map((h, i) => <path key={i} className="hair" d={h.d} strokeWidth={h.w} pathLength={1} />)}
      </g>
      {/* marcas */}
      {MARKS.map((m) => (
        <g key={m.id} className="map-mark">
          <circle cx={m.x} cy={m.y} r="4.5" fill="var(--gold-light)" />
          <circle cx={m.x} cy={m.y} r="11" fill="none" stroke="var(--gold-light)" strokeWidth="0.8" />
          <text x={m.lx} y={m.ly} className="map-n">{m.n}</text>
          <text x={m.lx} y={m.ly + 16} className="map-label">{m.label}</text>
        </g>
      ))}
    </svg>
  );
}

export function Method() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    revealIn(root.current!);
    if (reducedMotion) return;
    const q = gsap.utils.selector(root);
    const draw = (sel: string) => q(sel);
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.map', start: 'top 75%', once: true } });
    gsap.set(draw('.map-guide path, .map-eye path, .map-eye circle, .map-lines path, .map-brow .hair'), { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(draw('.map-brow .hair'), { autoAlpha: 0 });
    tl.to(draw('.map-guide path'), { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.015 })
      .to(draw('.map-eye path, .map-eye circle'), { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.15 }, 0.3)
      .to(draw('.map-lines path'), { strokeDashoffset: 0, duration: 1, ease: 'power3.inOut', stagger: 0.22 }, 0.9)
      .fromTo(draw('.map-mark'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'back.out(2)', stagger: 0.18 }, 1.6)
      .to(draw('.map-brow .hair'), { strokeDashoffset: 0, autoAlpha: 1, duration: 0.4, ease: 'power1.out', stagger: 0.01 }, 2.1);
    gsap.fromTo(q('.step'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, clearProps: 'transform', scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true } });
  }, { scope: root });

  return (
    <section ref={root} className="method" id="desenho" aria-labelledby="desenho-t">
      <div className="wrap method-grid">
        <div className="method-copy">
          <p className="kicker" data-reveal>O desenho</p>
          <h2 id="desenho-t" className="h2" data-split>Antes do pigmento, <em>o desenho.</em></h2>
          <p className="method-text" data-reveal>Nenhuma sobrancelha sai de um molde. O desenho nasce das proporções do seu rosto: onde ela começa, onde fica o arco, até onde vai a cauda. Você vê o traço no espelho e só então a Mônica começa, fio a fio.</p>
        </div>
        <figure className="method-figure" data-reveal>
          <BrowMap />
          <figcaption>Fig. 02 · O mapeamento: linhas a partir do nariz e da pupila definem início, arco e cauda.</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <ol className="steps" aria-label="Como é o atendimento">
          {steps.map((s) => (
            <li key={s.n} className="step">
              <span className="step-n">{s.n}</span>
              <h3 className="step-t">{s.title}</h3>
              <p className="step-p">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
