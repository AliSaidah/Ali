import { useRef } from 'react';
import { site, courses, courseHref } from '../content';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { revealIn } from '../lib/reveal';
import { Brow, Arrow } from './Brand';

// Quem atende: retrato inteiro, números do perfil dela (+10 anos, +2.000 clientes) e a assinatura.
export function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    revealIn(root.current!);
    if (reducedMotion) return;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const q = gsap.utils.selector(root);
    if (!touch) {
      gsap.fromTo(q('.about-photo img'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.about-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(q('.about-frame'), { x: -6, y: -6 }, { x: 20, y: 20, ease: 'none', scrollTrigger: { trigger: '.about-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(q('.about-sign'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 2.2, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: '.about-sign', start: 'top 88%', once: true } });
    } else {
      gsap.fromTo(q('.about-sign'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.about-sign', start: 'top 90%', once: true } });
    }
    q('.stat-n').forEach((el: HTMLElement) => {
      const end = Number(el.dataset.n);
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('pt-BR'); } });
    });
  }, { scope: root });

  return (
    <section ref={root} className="about" id="monica" aria-labelledby="monica-t">
      <div className="wrap about-grid">
        <figure className="about-photo" data-reveal>
          <div className="about-stage">
            <span className="about-frame" aria-hidden="true" />
            <div className="about-img"><img src={site.photo} alt={`${site.owner} de blazer branco, segurando uma xícara`} width={1080} height={1350} loading="lazy" /></div>
          </div>
          <figcaption>Fig. 03 · {site.owner}, {site.role.toLowerCase()}</figcaption>
        </figure>

        <div className="about-copy">
          <p className="kicker" data-reveal>Quem atende</p>
          <h2 id="monica-t" className="h2" data-split>Mônica <em>Menezes</em></h2>
          <p className="about-role" data-reveal>{site.role}{site.registry ? ` · ${site.registry}` : ''}</p>
          <p className="about-text" data-reveal>
            Há mais de {site.years} anos, a Mônica dedica o seu trabalho ao olhar: sobrancelhas, micropigmentação e cuidados com o rosto.
            Cada atendimento começa com conversa e desenho, e o foco é sempre o mesmo, um resultado natural.
          </p>
          <dl className="stats" data-reveal>
            <div><dt className="sr-only">Experiência</dt><dd><span className="stat-plus">+</span><span className="stat-n" data-n={site.years}>{site.years}</span><span className="stat-l">anos de experiência</span></dd></div>
            <div><dt className="sr-only">Clientes</dt><dd><span className="stat-plus">+</span><span className="stat-n" data-n={site.clients.replace('.', '')}>{site.clients}</span><span className="stat-l">clientes atendidas</span></dd></div>
          </dl>
          <p className="about-sign" aria-hidden="true">Mônica Menezes</p>
        </div>
      </div>

      <div className="courses" id="cursos" aria-labelledby="cursos-t">
        <div className="wrap courses-grid">
          <div className="courses-copy">
            <p className="kicker" data-reveal>Cursos</p>
            <h2 id="cursos-t" className="h2" data-split>A Mônica também <em>ensina.</em></h2>
            <p className="courses-text" data-reveal>{courses.text}</p>
            <a className="btn btn--ink" href={courseHref} target="_blank" rel="noopener noreferrer" data-reveal>Saber dos cursos <Arrow /></a>
          </div>
          <div className="courses-sheet" aria-hidden="true">
            {[31, 47, 63].map((seed, i) => (
              <div key={seed} className="sheet-row" data-draw>
                <span className="sheet-n">Exercício {String(i + 1).padStart(2, '0')}</span>
                <Brow count={90 + i * 30} seed={seed} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
