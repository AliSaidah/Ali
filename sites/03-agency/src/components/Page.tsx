import React, { useRef, useState, type ReactNode } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion';
import { contact, type Block, type QA, type TitleLine } from '../content';
import { Arrow, Dot, Mark } from './Chrome';
import { Check } from './Hero';

/* Uma linha de título: trechos em roxo e o ponto roxo do logo. */
export function Line({ line }: { line: TitleLine }) {
  const out: React.ReactNode[] = [];
  line.forEach((s, j) => {
    if ('dot' in s) return;
    const el = s.em ? <em key={j}>{s.t}</em> : <span key={j}>{s.t}</span>;
    // A última palavra e o ponto roxo nunca se separam numa quebra de linha.
    out.push('dot' in (line[j + 1] ?? {}) ? <span key={j} className="nw">{el}<Dot /></span> : el);
  });
  return <>{out}</>;
}

export type Crumb = { path: string; label: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Você está em">
      <ol>
        <li><a href="/">Início</a></li>
        {items.map((c, i) => (
          <li key={c.path}>{i === items.length - 1 ? <span aria-current="page">{c.label}</span> : <a href={c.path}>{c.label}</a>}</li>
        ))}
      </ol>
    </nav>
  );
}

/* Topo das páginas internas: o mesmo gesto do topo da home (blocos de rascunho viram texto),
   com a marca 03 ao fundo, menor. */
export function PageHero({ crumbs, title, lead, cta = true, small = false, children }: {
  crumbs: Crumb[]; title: TitleLine[] | string; lead?: string; cta?: boolean; small?: boolean; children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.timeline({ delay: 0.1 })
      .fromTo('.crumbs li', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0)
      .fromTo('.hl-skel', { scaleX: 0 }, { scaleX: 1, duration: 0.6, stagger: 0.1, ease: 'power3.inOut' }, 0.05)
      .fromTo('.hl-txt', { y: 0, yPercent: 108 }, { y: 0, yPercent: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.55)
      .set('.hl-skel', { transformOrigin: '100% 50%' }, 0.55)
      .to('.hl-skel', { scaleX: 0, duration: 0.55, stagger: 0.1, ease: 'power3.inOut' }, 0.62)
      .fromTo('.phero-title .vdot', { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(3)' }, 1.2)
      .fromTo('.phero-foot > *', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }, 0.95)
      .fromTo('.phero-mark', { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 1.6, ease: 'expo.out' }, 0.2);
  }, { scope: ref });

  const lines = typeof title === 'string' ? [[{ t: title }]] as TitleLine[] : title;
  return (
    <section ref={ref} className={`phero${small ? ' phero--small' : ''}`} data-top>
      <Mark className="phero-mark" />
      <div className="wrap phero-inner">
        <Crumbs items={crumbs} />
        <h1 className="phero-title">
          {lines.map((l, i) => (
            <span key={i} className="hl"><span className="hl-in"><span className="hl-skel" aria-hidden="true" /><span className="hl-txt"><Line line={l} /></span></span></span>
          ))}
        </h1>
        {(lead || cta || children) && (
          <div className="phero-foot">
            {lead && <p className="phero-lead">{lead}</p>}
            {children}
            {cta && <a className="btn btn--white" href={contact.href} target="_blank" rel="noopener noreferrer">Quero minha prévia grátis <Arrow /></a>}
          </div>
        )}
      </div>
    </section>
  );
}

/* Seção em duas colunas: título fixo à esquerda, conteúdo à direita. */
export function Split({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="split" id={id}>
      <div className="wrap split-grid">
        <div className="split-head">
          {eyebrow && <p className="eyebrow" data-fade>{eyebrow}</p>}
          <h2 className="title title--md" data-split>{title}</h2>
        </div>
        <div className="split-body" data-fade>{children}</div>
      </div>
    </section>
  );
}

/* Lista com o check roxo. */
export function Bullets({ items }: { items: string[] }) {
  return <ul className="bullets">{items.map((t) => <li key={t}><Check />{t}</li>)}</ul>;
}

/* Grade de cartões (mesma da home, que se enche de roxo no hover). */
export function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="inc-grid">
      {items.map((it, i) => (
        <li key={it.title} className="inc" data-fade>
          <span className="inc-num">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="inc-title">{it.title}</h3>
          <p className="inc-text">{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* Linhas-link grandes: o fundo roxo entra da esquerda no hover. */
export function Rows({ items }: { items: { href: string; title: string; text?: string; meta?: string }[] }) {
  return (
    <ul className="rows">
      {items.map((it, i) => (
        <li key={it.href} data-fade>
          <a className="row" href={it.href}>
            <span className="row-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="row-main">
              {it.meta && <span className="row-meta">{it.meta}</span>}
              <span className="row-title">{it.title}</span>
              {it.text && <span className="row-text">{it.text}</span>}
            </span>
            <span className="row-go" aria-hidden="true"><Arrow dir="right" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* Perguntas em acordeão (reaproveitado em várias páginas). */
export function Accordion({ items, idPrefix }: { items: QA[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`qa${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button type="button" className="qa-q" aria-expanded={isOpen} aria-controls={`${idPrefix}-${i}`} id={`${idPrefix}-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{f.q}</span>
                <span className="qa-icon" aria-hidden="true"><i /><i /></span>
              </button>
            </h3>
            <div className="qa-a" id={`${idPrefix}-${i}`} role="region" aria-labelledby={`${idPrefix}-q-${i}`}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection({ items, title, idPrefix, more = true }: { items: QA[]; title?: ReactNode; idPrefix: string; more?: boolean }) {
  return (
    <section className="faq">
      <div className="wrap faq-grid">
        <div className="sec-head">
          <p className="eyebrow" data-fade>Perguntas</p>
          <h2 className="title title--md" data-split>{title ?? <>Dúvidas <span className="nw"><em>comuns</em><Dot /></span></>}</h2>
          {more && <p className="faq-more" data-fade><a className="link-under" href="/perguntas-frequentes/">Ver todas as perguntas <Arrow dir="right" /></a></p>}
        </div>
        <div data-fade><Accordion items={items} idPrefix={idPrefix} /></div>
      </div>
    </section>
  );
}

/* Texto corrido (artigos e páginas de conteúdo). */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) =>
        'h2' in b ? <h2 key={i}>{b.h2}</h2>
          : 'p' in b ? <p key={i}>{b.p}</p>
            : 'tip' in b ? <p key={i} className="prose-tip">{b.tip}</p>
              : <ul key={i}>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>,
      )}
    </div>
  );
}
