import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';
import { site, hours, steps, areas, areasHref, bookHref, wa } from '../content';
import { ScanMark, Arrow, WhatsIcon } from './Brand';

/* ───────────────────────── Topo: o feixe varre e revela o título ───────────────────────── */

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = ref.current!;
    const stage = root.querySelector<HTMLElement>('.hero-stage')!;
    const beam = root.querySelector<HTMLElement>('.beam')!;
    const horizon = root.querySelector<HTMLElement>('.hero-horizon')!;
    const foot = root.querySelectorAll('.hero-foot > *, .hero-top > *');

    if (reducedMotion) { gsap.set(beam, { autoAlpha: 0 }); return; }

    const H = stage.offsetHeight;
    const Y = horizon.offsetTop - stage.offsetTop;
    const clip = () => {
      const y = Number(gsap.getProperty(beam, 'y'));
      stage.style.clipPath = `inset(0 0 ${Math.max(0, H - y)}px 0)`;
    };
    gsap.set(stage, { clipPath: `inset(0 0 ${H}px 0)` });
    gsap.set(beam, { y: 0, scaleX: 0, autoAlpha: 1 });
    gsap.set(horizon, { scaleX: 0 });
    gsap.set(foot, { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({ delay: 0.25 });
    tl.to(beam, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' })
      .to(beam, { y: Y, duration: 1.9, ease: 'power1.inOut', onUpdate: clip,
        onComplete: () => { stage.style.clipPath = ''; } })
      .set(horizon, { scaleX: 1 })
      .to(beam, { autoAlpha: 0, duration: 0.9, ease: 'power2.out' })
      .to(foot, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07, clearProps: 'transform' }, '-=0.9');

    // Rolagem: a chama sobe um pouco mais devagar que o texto.
    gsap.to('.hero-mark', {
      yPercent: -14, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="inicio" className="hero">
      <div className="hero-top">
        <p className="kicker">Depilação a laser · {site.city}, {site.state}</p>
        <p className="kicker kicker--muted">Unidade {site.district} · {site.address}</p>
      </div>

      <div className="hero-scan">
        <div className="hero-stage">
          <h1 className="hero-title">
            <span className="ht ht--heavy">Depilação</span>
            <span className="ht">a <b>laser</b> de</span>
            <span className="ht">alta tecnologia<span className="ht-dot">.</span></span>
            <span className="sr"> em {site.city}</span>
          </h1>
          <ScanMark className="hero-mark" />
        </div>
        <span className="beam" aria-hidden="true"><i /></span>
        <span className="hero-horizon" aria-hidden="true" />
      </div>

      <div className="hero-foot">
        <div className="hero-lead">
          <p>A unidade da Laser Dream no Centro de Catanduva: atendimento próximo, preço acessível e agendamento direto pelo WhatsApp.</p>
          <div className="hero-ctas">
            <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer">
              <WhatsIcon className="btn-ico" /> Agendar avaliação
            </a>
            <a className="btn btn--line" href="#areas" onClick={(e) => { e.preventDefault(); scrollToTarget('#areas'); }}>
              Escolher áreas <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-info">
          <p className="info-k">Onde</p>
          <p>{site.address}<br />{site.district} · {site.city}</p>
          <a className="link-line" href={site.maps} target="_blank" rel="noopener noreferrer">Abrir no mapa</a>
        </div>
        <div className="hero-info">
          <p className="info-k">Quando</p>
          {hours.slice(0, 2).map((h) => <p key={h.day}>{h.day} <span>{h.time}</span></p>)}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Como funciona: o feixe atravessa e dispara em cada etapa ───────────────────────── */

export function How() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const root = ref.current!;
    const items = gsap.utils.toArray<HTMLElement>('.step', root);
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
      const wide = ctx.conditions!.wide;
      gsap.set('.how-beam', { [wide ? 'scaleX' : 'scaleY']: 0 });
      gsap.set(items.map((s) => s.querySelector('.step-pulse')), { [wide ? 'scaleY' : 'scaleX']: 0 });
      gsap.set(items.map((s) => s.querySelectorAll('h3, p')), { autoAlpha: 0, y: 16 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.how-track', start: wide ? 'top 72%' : 'top 80%', once: true } });
      const D = wide ? 2.1 : 2.6;
      tl.to('.how-beam', { [wide ? 'scaleX' : 'scaleY']: 1, duration: D, ease: 'power1.inOut' }, 0);
      items.forEach((s, i) => {
        const at = (D * (i + 0.35)) / items.length;
        tl.to(s.querySelector('.step-pulse'), { [wide ? 'scaleY' : 'scaleX']: 1, duration: 0.35, ease: 'power3.out' }, at)
          .add(() => s.classList.add('is-lit'), at + 0.1)
          .to(s.querySelectorAll('h3, p'), { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }, at + 0.12);
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="como-funciona" className="how">
      <div className="how-head">
        <p className="kicker rv">Como funciona a depilação a laser</p>
        <h2 className="h2 rv">Luz que vai <b>até a raiz.</b></h2>
        <p className="how-intro rv">Antes de marcar, entenda o caminho do laser: o que acontece na avaliação, em cada disparo e por que as sessões são feitas em intervalos.</p>
      </div>
      <div className="how-track">
        <span className="how-beam" aria-hidden="true" />
        <ol className="how-steps">
          {steps.map((s) => (
            <li key={s.n} className="step">
              <span className="step-pulse" aria-hidden="true" />
              <span className="step-n" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Áreas: o feixe para na área e monta o pedido do WhatsApp ───────────────────────── */

export function Areas() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const beamRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const intro = useRef(true);

  const beamTo = (i: number, instant = false) => {
    const row = listRef.current?.children[i] as HTMLElement | undefined;
    if (!row || !beamRef.current) return;
    const y = row.offsetTop + row.offsetHeight / 2;
    if (instant || reducedMotion) gsap.set(beamRef.current, { y });
    else gsap.to(beamRef.current, { y, duration: 0.75, ease: 'expo.out', overwrite: true });
  };

  useLayoutEffect(() => { if (!intro.current) beamTo(active); }, [active]);

  useEffect(() => {
    const onResize = () => beamTo(active, true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  useGSAP(() => {
    const rows = gsap.utils.toArray<HTMLElement>('.area-row', ref.current);
    if (reducedMotion) { intro.current = false; beamTo(0, true); return; }
    // Ao entrar: o feixe varre a lista de cima a baixo, acende cada área e volta para a primeira.
    const last = rows[rows.length - 1];
    gsap.set(beamRef.current, { y: 0, autoAlpha: 0 });
    gsap.set(rows, { autoAlpha: 0.18 });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: listRef.current, start: 'top 70%', once: true },
      onComplete: () => { intro.current = false; },
    });
    tl.to(beamRef.current, { autoAlpha: 1, duration: 0.3 })
      .to(beamRef.current, { y: last.offsetTop + last.offsetHeight, duration: 1.5, ease: 'power1.inOut' }, 0)
      .to(rows, { autoAlpha: 1, duration: 0.5, stagger: 1.5 / rows.length, ease: 'power2.out', clearProps: 'opacity,visibility' }, 0.15)
      .to(beamRef.current, { y: rows[0].offsetTop + rows[0].offsetHeight / 2, duration: 0.9, ease: 'expo.inOut' });
  }, { scope: ref });

  const toggle = (id: string, i: number) => {
    setActive(i);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const area = areas[active];
  const names = areas.filter((a) => picked.includes(a.id)).map((a) => a.name);

  return (
    <section ref={ref} id="areas" className="areas" data-nav="dark">
      <div className="areas-head">
        <p className="kicker rv">Escolha as áreas</p>
        <h2 className="h2 rv">Da axila <b>ao tornozelo.</b></h2>
        <p className="areas-intro rv">Toque nas áreas que você quer tratar. O pedido de avaliação vai pronto para o WhatsApp da unidade.</p>
      </div>

      <div className="areas-grid">
        <div className="areas-list-wrap">
          <span ref={beamRef} className="area-beam" aria-hidden="true"><i /></span>
          <ol ref={listRef} className="areas-list">
            {areas.map((a, i) => {
              const on = picked.includes(a.id);
              return (
                <li key={a.id} className={`area-row${i === active ? ' is-active' : ''}${on ? ' is-picked' : ''}`}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => toggle(a.id, i)}
                  >
                    <span className="area-n">0{i + 1}</span>
                    <span className="area-name">{a.name}</span>
                    <span className="area-where">{a.where}</span>
                    <span className="area-check" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="areas-panel" aria-live="polite">
          <div key={area.id} className="panel-area">
            <p className="panel-k">Área 0{active + 1} de 0{areas.length}</p>
            <h3>{area.name}</h3>
            <p className="panel-where">{area.where}</p>
            <p className="panel-text">{area.text}</p>
          </div>
          <div className="panel-sel">
            <p className="panel-k">Seu pedido de avaliação</p>
            {names.length ? (
              <ul className="chips">
                {names.map((n) => <li key={n}>{n}</li>)}
              </ul>
            ) : (
              <p className="panel-empty">Nenhuma área escolhida ainda. Toque nas áreas da lista.</p>
            )}
          </div>
          <a className="btn btn--gold btn--block" href={areasHref(names)} target="_blank" rel="noopener noreferrer">
            <WhatsIcon className="btn-ico" />
            {names.length ? `Pedir avaliação · ${names.length} ${names.length === 1 ? 'área' : 'áreas'}` : 'Pedir avaliação'}
          </a>
          <a className="link-line link-line--light" href={wa('Olá! Vi o site da Laser Dream Catanduva. Quais outras áreas vocês atendem na depilação a laser?')} target="_blank" rel="noopener noreferrer">
            Outra área? Pergunte no WhatsApp
          </a>
        </aside>
      </div>
    </section>
  );
}
