import { useRef } from 'react';
import { B_PATH, B_VIEWBOX, B_STROKES, B_DOT } from '../lib/logo';
import { gsap, useGSAP, reducedMotion, getLenis } from '../lib/motion';
import { site, DEMO } from '../content';

/** Abertura: o B da logo se escreve em dourado e voa para o lugar dele no menu. */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current!;
    if (reducedMotion) { el.remove(); onDone(); return; }
    document.documentElement.classList.add('is-intro');
    getLenis()?.stop();
    const mark = el.querySelector<SVGSVGElement>('.intro-b')!;
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    if (!DEMO) {
      tl.fromTo('.intro-s1', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.95 })
        .fromTo('.intro-s2', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.05 }, '-=0.12')
        .fromTo('.intro-dot', { attr: { r: 0 } }, { attr: { r: B_DOT.r + 14 }, duration: 0.3, ease: 'back.out(3)' }, '-=0.1');
    } else {
      tl.fromTo(mark, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2 });
    }
    tl.fromTo('.intro-word span', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.025, ease: 'power2.out' }, '-=0.35')
      .add(() => {
        // FLIP: leva o B até o monograma do menu.
        const target = document.querySelector('.nav .mono');
        const from = mark.getBoundingClientRect();
        const to = target?.getBoundingClientRect();
        const t2 = gsap.timeline({ onComplete: () => { document.documentElement.classList.remove('is-intro'); getLenis()?.start(); el.remove(); } });
        t2.to('.intro-word', { autoAlpha: 0, y: -10, duration: 0.4, ease: 'power2.in' }, 0);
        if (to && to.width > 0) {
          t2.to(mark, {
            x: to.left + to.width / 2 - (from.left + from.width / 2),
            y: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.height / from.height, duration: 1.05, ease: 'expo.inOut',
          }, 0.1);
        }
        t2.to(el, { backgroundColor: 'rgba(244,231,225,0)', duration: 0.7, ease: 'power1.inOut' }, 0.45)
          .to(mark, { autoAlpha: 0, duration: 0.2 }, 1.05)
          .add(onDone, 0.55);
      }, '+=0.35');
  }, { scope: root });

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="intro-inner">
        {DEMO ? (
          <svg className="intro-b" viewBox="0 0 100 120"><text x="50" y="92" textAnchor="middle" fontFamily="Instrument Serif" fontStyle="italic" fontSize="110" fill="url(#ig)">A</text><defs><Gold /></defs></svg>
        ) : (
          <svg className="intro-b" viewBox={B_VIEWBOX}>
            <defs>
              <Gold />
              <mask id="intro-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="720">
                <g fill="none" stroke="#fff" strokeWidth="78" strokeLinecap="round" strokeLinejoin="round">
                  <path className="intro-s1" d={B_STROKES[0]} pathLength={1} strokeDasharray="1 1" />
                  <path className="intro-s2" d={B_STROKES[1]} pathLength={1} strokeDasharray="1 1" />
                </g>
                <circle className="intro-dot" cx={B_DOT.cx} cy={B_DOT.cy} r="0" fill="#fff" />
              </mask>
            </defs>
            <path d={B_PATH} fill="url(#ig)" fillRule="evenodd" mask="url(#intro-mask)" />
          </svg>
        )}
        <p className="intro-word">{site.name.split('').map((c, i) => <span key={i}>{c === ' ' ? ' ' : c}</span>)}</p>
      </div>
    </div>
  );
}

function Gold() {
  return (
    <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#8A6A36" />
      <stop offset="0.45" stopColor="#D9B97E" />
      <stop offset="0.7" stopColor="#B08A4F" />
      <stop offset="1" stopColor="#7A5C2E" />
    </linearGradient>
  );
}
