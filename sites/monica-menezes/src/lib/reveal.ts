import { gsap, SplitText, reducedMotion } from './motion';

// Revelações comuns, aplicadas dentro de cada parte (cada seção chama no seu useGSAP).
// [data-split]: título que sobe palavra por palavra (sem máscara, seguro no iPhone).
// [data-reveal]: bloco que sobe com opacidade. [data-draw]: traços SVG (pathLength=1) desenhados.
export function revealIn(scope: HTMLElement) {
  if (reducedMotion) return;
  const q = gsap.utils.selector(scope);
  q('[data-split]').forEach((el: HTMLElement) => {
    const s = SplitText.create(el, { type: 'words', aria: 'auto' });
    gsap.fromTo(s.words, { autoAlpha: 0, yPercent: 45 }, { autoAlpha: 1, yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  q('[data-reveal]').forEach((el: HTMLElement) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  q('[data-draw]').forEach((el: HTMLElement) => {
    const paths = el.querySelectorAll('path, circle, line, ellipse');
    gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 0 });
    gsap.to(paths, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.4, ease: 'power2.inOut', stagger: { each: Math.min(0.12, 1.6 / paths.length) }, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}
