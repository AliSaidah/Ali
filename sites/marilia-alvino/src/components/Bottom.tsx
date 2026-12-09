import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../lib/motion';
import { site, photos, hours, bookHref, serviceHref, specialty, about, faq, preview } from '../content';
import { rng } from '../lib/cells';
import { CellCanvas } from './CellCanvas';
import { CELL_SHAPE } from './Top';
import { Arrow, WhatsIcon, InstaIcon, Wordmark } from './Brand';

/* ---------- Cicatriz de acne: o mapa de relevo da pele ---------- */

// Curvas de nível irregulares (como um mapa topográfico) em volta de alguns centros.
function contours() {
  const r = rng(31);
  const groups = [
    { cx: 205, cy: 230, rings: 7, base: 22, step: 21 },
    { cx: 430, cy: 390, rings: 6, base: 18, step: 19 },
    { cx: 470, cy: 140, rings: 4, base: 14, step: 17 },
  ];
  const paths: { d: string; g: number; k: number }[] = [];
  groups.forEach((g, gi) => {
    const p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28;
    for (let k = 0; k < g.rings; k++) {
      const rad = g.base + k * g.step;
      const pts: [number, number][] = [];
      const N = 48;
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2;
        const wob = 1 + 0.13 * Math.sin(3 * t + p1 + k * 0.25) + 0.07 * Math.sin(5 * t + p2 - k * 0.3) + 0.04 * Math.sin(2 * t + p3);
        pts.push([g.cx + Math.cos(t) * rad * wob * 1.12, g.cy + Math.sin(t) * rad * wob]);
      }
      // curva suave (Catmull-Rom → Bézier)
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < N; i++) {
        const p0 = pts[(i - 1 + N) % N], a = pts[i], b = pts[(i + 1) % N], c = pts[(i + 2) % N];
        const c1 = [a[0] + (b[0] - p0[0]) / 6, a[1] + (b[1] - p0[1]) / 6];
        const c2 = [b[0] - (c[0] - a[0]) / 6, b[1] - (c[1] - a[1]) / 6];
        d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`;
      }
      paths.push({ d: d + 'Z', g: gi, k });
    }
  });
  return paths;
}

const READ_POINTS = [
  { x: 205, y: 230, label: 'A1' },
  { x: 430, y: 390, label: 'B2' },
  { x: 470, y: 140, label: 'C3' },
];

export function Specialty() {
  const ref = useRef<HTMLElement>(null);
  const paths = useMemo(contours, []);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.set('.relief path', { strokeDashoffset: 1 });
    gsap.set('.relief-pt', { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' });
    ScrollTrigger.create({
      trigger: '.relief', start: 'top 75%', once: true,
      onEnter: () => {
        gsap.to('.relief path', { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: { each: 0.06, from: 'start' } });
        gsap.to('.relief-pt', { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'back.out(2)', stagger: 0.25, delay: 1.2 });
      },
    });
    // leve deslocamento das camadas na rolagem (só transform)
    gsap.to('.relief-layer--2', { yPercent: -4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.sp-steps li', {
      autoAlpha: 0, y: 30, duration: 1.1, ease: 'expo.out', stagger: 0.12,
      scrollTrigger: { trigger: '.sp-steps', start: 'top 85%', once: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="specialty" id="cicatriz">
      <div className="sp-text">
        <div className="sec-label rv"><span className="idx">03</span> {specialty.kicker}</div>
        <h2 className="sp-title rv">
          <span>{specialty.title[0]}</span>
          <span className="sp-title-2">{specialty.title[1]}</span>
        </h2>
        <p className="sp-script rv">{specialty.lines[0]}</p>
        {specialty.text.map((t) => <p key={t} className="sp-p rv">{t}</p>)}
        <a className="btn btn--ink rv" href={serviceHref('Cicatriz de acne')} target="_blank" rel="noopener noreferrer">
          <WhatsIcon className="btn-ico" /> {specialty.cta}
        </a>
      </div>

      <figure className="relief" aria-hidden="true">
        <svg viewBox="0 0 640 540">
          <g className="relief-grid">
            {Array.from({ length: 9 }, (_, i) => <line key={'v' + i} x1={i * 80} y1="0" x2={i * 80} y2="540" />)}
            {Array.from({ length: 7 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 90} x2="640" y2={i * 90} />)}
          </g>
          <g className="relief-layer relief-layer--1">
            {paths.filter((p) => p.g !== 1).map((p, i) => <path key={i} d={p.d} pathLength={1} className={p.k === 0 ? 'is-core' : ''} />)}
          </g>
          <g className="relief-layer relief-layer--2">
            {paths.filter((p) => p.g === 1).map((p, i) => <path key={i} d={p.d} pathLength={1} className={p.k === 0 ? 'is-core' : ''} />)}
          </g>
          {READ_POINTS.map((pt) => (
            <g key={pt.label} className="relief-pt" transform={`translate(${pt.x} ${pt.y})`}>
              <circle r="15" />
              <line x1="-24" y1="0" x2="-8" y2="0" /><line x1="8" y1="0" x2="24" y2="0" />
              <line x1="0" y1="-24" x2="0" y2="-8" /><line x1="0" y1="8" x2="0" y2="24" />
              <text x="22" y="-18">{pt.label}</text>
            </g>
          ))}
        </svg>
        <figcaption>Fig. 02 · Leitura do relevo da pele</figcaption>
      </figure>

      <ol className="sp-steps">
        {specialty.steps.map((s, i) => (
          <li key={s.k}>
            <span className="sp-n">0{i + 1}</span>
            <strong>{s.k}</strong>
            <span>{s.v}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Quem atende: a ficha ---------- */

export function About() {
  const ref = useRef<HTMLElement>(null);
  const rows: [string, string][] = [
    ['Nome', site.name],
    ['Área', 'Estética regenerativa e rejuvenescimento'],
    ['Especialidade', 'Cicatriz de acne'],
    ['Registro', site.registry || 'a informar'],
    ['Atendimento', `${site.city}, ${site.state}`],
    ['Instagram', site.instagram.handle],
  ];

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.ficha-row', {
      autoAlpha: 0, x: -24, duration: 0.9, ease: 'expo.out', stagger: 0.09,
      scrollTrigger: { trigger: '.ficha', start: 'top 78%', once: true },
    });
    gsap.from('.ab-sign', {
      clipPath: 'inset(0 100% 0 0)', duration: 2.2, ease: 'power2.inOut', clearProps: 'clipPath',
      scrollTrigger: { trigger: '.ab-name', start: 'top 80%', once: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="about" id="marilia">
      <div className="ab-head">
        <div className="sec-label rv"><span className="idx">04</span> {about.kicker}</div>
        <h2 className="ab-name rv">
          <span className="ab-caps">{site.firstName}</span>
          <span className="ab-sign">{site.lastName}</span>
        </h2>
        {about.text.map((t) => <p key={t} className="ab-p rv">{t}</p>)}
      </div>

      <div className="ficha rv">
        <div className="ficha-top">
          <span>Ficha</span>
          <span>{site.area}</span>
        </div>
        <div className="ficha-body">
          <div className="ficha-photo">
            <img src={photos.portrait.src} alt="" width={632} height={632} loading="lazy" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points={CELL_SHAPE} /></svg>
          </div>
          <dl>
            {rows.map(([k, v]) => (
              <div className="ficha-row" key={k}>
                <dt>{k}</dt>
                <dd>{k === 'Instagram' ? <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Perguntas: lista à esquerda, resposta grande à direita ---------- */

export function Faq() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo('.faq-item.is-active .faq-a > *', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 });
  }, { scope: ref, dependencies: [active] });

  return (
    <section ref={ref} className="faq" id="perguntas">
      <div className="faq-head">
        <div className="sec-label rv"><span className="idx">05</span> Perguntas</div>
        <h2 className="faq-title rv">O que perguntam <em>antes</em> da primeira consulta.</h2>
      </div>
      <ol className="faq-list">
        {faq.map((f, i) => (
          <li key={f.q} className={`faq-item${i === active ? ' is-active' : ''}`}>
            <button type="button" className="faq-q" aria-expanded={i === active} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setActive(i)}>
              <span className="faq-n">0{i + 1}</span>
              <span className="faq-qt">{f.q}</span>
              <Arrow />
            </button>
            <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={i !== active}>
              <span className="faq-big" aria-hidden="true">0{i + 1}</span>
              <p className="faq-aq">{f.q}</p>
              <p>{f.a}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Contato ---------- */

// Hora de Brasília, sem depender do fuso de quem visita.
function brasiliaNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, min: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
}
const fmt = ([h, m]: [number, number]) => `${h}h${m ? String(m).padStart(2, '0') : ''}`;

function useStatus() {
  const [now, setNow] = useState(brasiliaNow);
  useEffect(() => { const id = setInterval(() => setNow(brasiliaNow()), 60_000); return () => clearInterval(id); }, []);
  const today = hours[now.day];
  if (today.open && today.close) {
    const o = today.open[0] * 60 + today.open[1], c = today.close[0] * 60 + today.close[1];
    if (now.min >= o && now.min < c) return { open: true, day: now.day, text: `Aberto agora · até ${fmt(today.close)}` };
    if (now.min < o) return { open: false, day: now.day, text: `Fechado agora · abre hoje às ${fmt(today.open)}` };
  }
  for (let k = 1; k <= 7; k++) {
    const d = hours[(now.day + k) % 7];
    if (d.open) return { open: false, day: now.day, text: `Fechado agora · abre ${k === 1 ? 'amanhã' : d.day.toLowerCase()} às ${fmt(d.open)}` };
  }
  return { open: false, day: now.day, text: 'Fechado agora' };
}

const CONTACT_ORIGIN: [number, number] = [0.8, 0.3];

export function Contact() {
  const status = useStatus();
  const ref = useRef<HTMLElement>(null);
  const [map, setMap] = useState(false);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.ct-info > *', {
      autoAlpha: 0, y: 26, duration: 1, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: '.ct-info', start: 'top 82%', once: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="contact" id="contato">
      <CellCanvas className="ct-canvas" cell={150} origin={CONTACT_ORIGIN} />
      <div className="ct-inner">
        <div className="ct-main">
          <div className="sec-label rv"><span className="idx">06</span> Contato</div>
          <h2 className="ct-title rv">Agende sua <em>avaliação.</em></h2>
          <p className={`ct-status rv${status.open ? ' is-open' : ''}`}><span className="ct-dot" /> {status.text}</p>
          <div className="ct-ctas rv">
            <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon className="btn-ico" /> {site.phone}</a>
            <a className="btn btn--line" href={site.instagram.url} target="_blank" rel="noopener noreferrer"><InstaIcon className="btn-ico" /> {site.instagram.handle}</a>
          </div>
        </div>

        <div className="ct-info">
          <div className="ct-block">
            <span className="ct-k">Endereço</span>
            <a className="ct-addr" href={site.maps} target="_blank" rel="noopener noreferrer">{site.address}<br />{site.city}, {site.state} <Arrow /></a>
          </div>
          <div className="ct-block">
            <span className="ct-k">Horário</span>
            <ul className="ct-hours">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                const h = hours[d];
                return (
                  <li key={d} className={d === status.day ? 'is-today' : ''}>
                    <span>{h.day}</span>
                    <span>{h.open && h.close ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Fechado'}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="ct-map">
            {map ? (
              <iframe title={`Mapa: ${site.addressFull}`} src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button type="button" onClick={() => setMap(true)}>
                <span>Ver o mapa aqui</span>
                <small>{site.address}</small>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <Wordmark className="ft-mark" />
      <p className="ft-line">{site.area} · {site.city}, {site.state}</p>
      <p className="ft-small">
        {site.name}{site.role ? ` · ${site.role}` : ''}{site.registry ? ` · ${site.registry}` : ' · registro profissional a informar'}<br />
        Todo procedimento é indicado após avaliação individual. © {year}
      </p>
      {preview.enabled && <p className="ft-small ft-credit">Prévia de site feita pela {preview.agency}</p>}
    </footer>
  );
}
