import { useRef, useState } from 'react';
import { business, about, rituals, porcelain, dayspa, club, gift, faq, photos, bookHref, bookFor, wa } from '../content';
import { mapsHref, mapsEmbed } from '../business';
import { Monogram, Arrow, WhatsIcon, Fio, Title } from './Brand';
import { Mirror } from './FogMirror';
import { gsap, useGSAP, reducedMotion, scrollToTarget } from '../lib/motion';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

/* ───────── Quem atende ───────── */
export function About() {
  const first = about.dropText.charAt(0);
  return (
    <section id="tania" className="about">
      <div className="wrap about-grid">
        <aside className="about-side" data-rise-group>
          <div className="medal" data-rise>
            <div className="medal-ring" />
            <Monogram className="medal-mono" />
          </div>
          <p className="eyebrow" data-rise>{about.kicker}</p>
          <h2 className="about-name" data-write>{business.professional.name}</h2>
          <p className="about-nick" data-rise>“{business.nickname}”</p>
          <p className="about-reg" data-rise>{business.professional.registry ? `Registro profissional: ${business.professional.registry}` : 'Registro profissional · a incluir'}</p>
        </aside>
        <div className="about-main">
          <p className="drop" data-lines><span className="drop-cap" aria-hidden="true">{first}</span><span className="sr-only">{first}</span>{about.dropText.slice(1)}</p>
          <p className="about-place" data-rise>{about.place}</p>
          <ul className="facts" data-rise-group>
            {about.facts.map((f) => (
              <li key={f.big} data-rise><strong>{f.big}</strong><span>{f.small}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap about-quotes">
        <Fio />
        <blockquote className="quote" data-rise>
          <p>{about.quotes[0]}</p>
          <footer>{about.quotes[1]}</footer>
        </blockquote>
      </div>
    </section>
  );
}

/* ───────── Carta de cuidados ───────── */
export function Rituals() {
  return (
    <section id="rituais" className="rituals">
      <div className="wrap rituals-head">
        <div>
          <p className="eyebrow" data-rise>Facial · Corporal · Spa</p>
          <Title lead="Carta de" script="cuidados" />
        </div>
        <p className="rituals-intro" data-rise>Escolha o seu momento. Todo cuidado começa com uma conversa e uma avaliação, para que a indicação seja feita para você, e não para todo mundo.</p>
      </div>
      <ol className="wrap carta">
        {rituals.map((r, i) => (
          <li key={r.name} className={`carta-item ${r.photo ? 'has-photo' : ''}`} data-carta>
            <span className="carta-line" aria-hidden="true" />
            <span className="carta-num" aria-hidden="true">{ROMAN[i]}</span>
            {r.photo && <span className="carta-thumb" aria-hidden="true"><img src={r.photo} alt="" loading="lazy" /></span>}
            <div className="carta-name">
              <h3>{r.name}</h3>
              <span className="carta-area">{r.area}</span>
            </div>
            <p className="carta-text">{r.text}</p>
            <div className="carta-actions">
              {r.anchor && <a className="carta-more" href={r.anchor} onClick={(e) => { e.preventDefault(); scrollToTarget(r.anchor!); }}>Saiba mais</a>}
              <a className="carta-book" href={bookFor(r.book)} {...ext}>Agendar <Arrow /></a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────── Pele de Porcelana ───────── */
export function Porcelain() {
  return (
    <section id="porcelana" className="porcelain">
      <div className="porcelain-glaze" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-rise>{porcelain.kicker}</p>
        <blockquote className="porcelain-quote">
          <p data-lines>{porcelain.quote[0]}<em>{porcelain.quote[1]}</em>{porcelain.quote[2]}</p>
          <footer data-ink>{porcelain.signature}</footer>
        </blockquote>
        <div className="porcelain-grid">
          <div className="porcelain-copy">
            <p data-rise>{porcelain.text}</p>
            <ol className="steps" data-rise-group>
              {porcelain.steps.map((s, i) => (
                <li key={s} data-rise><span>Etapa {String(i + 1).padStart(2, '0')}</span>{s}</li>
              ))}
            </ol>
            <a className="btn btn--ink" href={bookFor('uma vaga no Projeto Pele de Porcelana')} {...ext} data-rise>{porcelain.cta} <Arrow /></a>
          </div>
          <div className="seats" data-seats aria-label={`${porcelain.seats} vagas por vez`}>
            <div className="seats-row">
              {Array.from({ length: porcelain.seats }).map((_, i) => (
                <span key={i} className="seat" style={{ ['--i' as string]: i }}><span className="seat-glaze" /><b>{i + 1}</b></span>
              ))}
            </div>
            <p className="seats-cap"><strong>{porcelain.seats}</strong> pacientes por vez, <span>para o acompanhamento ser de perto.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Day Spa (seção escura, luz de vela) ───────── */
export function DaySpa() {
  const sec = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = sec.current!;
    const glow = el.querySelector<HTMLElement>('.candle');
    if (!glow || reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const qx = gsap.quickTo(glow, 'x', { duration: 1.4, ease: 'power3.out' });
    const qy = gsap.quickTo(glow, 'y', { duration: 1.4, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      qx(e.clientX - r.left - r.width * 0.5); qy(e.clientY - r.top - r.height * 0.5);
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, { scope: sec });
  return (
    <section id="dayspa" ref={sec} className="dayspa">
      <div className="candle" aria-hidden="true"><span /></div>
      <div className="wrap dayspa-grid">
        <div className="dayspa-photos">
          <Mirror src={photos.dayspa} alt="Bandeja do Day Spa com taças, toalhas e petiscos" position="58% 50%" className="mirror--dark dayspa-main" />
          <Mirror src={photos.dayspaSala} alt="Sala de atendimento à meia-luz, com abajur aceso e maca" position="60% 40%" className="mirror--dark dayspa-inset" />
        </div>
        <div className="dayspa-copy">
          <p className="eyebrow eyebrow--light" data-rise>{dayspa.kicker}</p>
          <Title lead={dayspa.title} script={dayspa.script} className="title--light" />
          <p className="dayspa-text" data-rise>{dayspa.text}</p>
          <ul className="dayspa-list" data-rise-group>
            {dayspa.list.map((l) => <li key={l} data-rise><span aria-hidden="true">✦</span>{l}</li>)}
          </ul>
          <a className="btn btn--gold" href={bookFor('um Day Spa')} {...ext} data-rise><WhatsIcon /> Agendar um Day Spa</a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Clube da Estética ───────── */
export function Club() {
  const now = new Date().getMonth();
  return (
    <section id="clube" className="club">
      <div className="wrap club-head">
        <div>
          <p className="eyebrow" data-rise>{club.kicker}</p>
          <Title lead={club.title} script={club.script} />
        </div>
        <div className="club-copy">
          <p data-rise>{club.text}</p>
          <a className="btn btn--line" href={bookFor('informações sobre o Clube da Estética')} {...ext} data-rise>{club.cta} <Arrow /></a>
        </div>
      </div>
      <div className="wrap">
        <ol className="year" data-year aria-label="Uma sessão por mês, o ano inteiro">
          <span className="year-line" aria-hidden="true" />
          {club.months.map((m, i) => (
            <li key={m} className={`month ${i === now ? 'is-now' : ''}`}>
              <span className="month-dot"><span className="month-fill" /></span>
              <span className="month-name">{m}</span>
            </li>
          ))}
        </ol>
        <p className="year-cap" data-rise>Uma sessão por mês, com acompanhamento. <span>O ano inteiro de cuidado.</span></p>
      </div>
    </section>
  );
}

/* ───────── Vale-presente ao vivo ───────── */
export function Gift() {
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [item, setItem] = useState(gift.options[4]);
  const card = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = card.current!;
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const inner = el.querySelector<HTMLElement>('.gcard')!;
    const sheen = el.querySelector<HTMLElement>('.gcard-sheen')!;
    const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    const sx = gsap.quickTo(sheen, 'xPercent', { duration: 0.8, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 14); rx(-py * 12); sx(px * 120);
    };
    const leave = () => { rx(0); ry(0); sx(0); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, { scope: card });

  const href = wa(gift.message(item, to.trim(), from.trim()));
  return (
    <section id="presente" className="gift">
      <div className="wrap gift-head">
        <p className="eyebrow" data-rise>{gift.kicker} <span className="tag">{gift.season}</span></p>
        <Title lead={gift.title} script={gift.script} />
      </div>
      <div className="wrap gift-grid">
        <div ref={card} className="gcard-stage" data-gcard>
          <div className="gcard" aria-live="polite">
            <span className="gcard-sheen" aria-hidden="true" />
            <span className="gcard-ribbon" aria-hidden="true">{gift.season}</span>
            <div className="gcard-top">
              <Monogram className="gcard-mono" />
              <span className="gcard-kicker">Vale-presente</span>
            </div>
            <p className="gcard-item">{item}</p>
            <dl className="gcard-names">
              <div><dt>Para</dt><dd>{to.trim() || '·····'}</dd></div>
              <div><dt>De</dt><dd>{from.trim() || '·····'}</dd></div>
            </dl>
            <div className="gcard-foot"><span>{business.name} · {business.nickname}</span><span>{business.instagram.handle}</span></div>
          </div>
        </div>
        <form className="gift-form" onSubmit={(e) => { e.preventDefault(); window.open(href, '_blank', 'noopener'); }}>
          <p className="gift-text" data-rise>{gift.text}</p>
          <div className="field" data-rise>
            <label htmlFor="g-to">Para</label>
            <input id="g-to" value={to} onChange={(e) => setTo(e.target.value.slice(0, 28))} placeholder="Nome de quem vai receber" autoComplete="off" />
          </div>
          <div className="field" data-rise>
            <label htmlFor="g-from">De</label>
            <input id="g-from" value={from} onChange={(e) => setFrom(e.target.value.slice(0, 28))} placeholder="O seu nome" autoComplete="given-name" />
          </div>
          <fieldset className="chips" data-rise>
            <legend>O momento</legend>
            {gift.options.map((o) => (
              <label key={o} className={`chip ${o === item ? 'is-on' : ''}`}>
                <input type="radio" name="g-item" value={o} checked={o === item} onChange={() => setItem(o)} />{o}
              </label>
            ))}
          </fieldset>
          <a className="btn btn--gold" href={href} {...ext} data-rise><WhatsIcon /> Pedir este vale pelo WhatsApp</a>
        </form>
      </div>
    </section>
  );
}

/* ───────── Perguntas ───────── */
export function Faq() {
  return (
    <section id="duvidas" className="faq">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <p className="eyebrow" data-rise>Dúvidas</p>
          <Title lead="Perguntas" script="frequentes" />
        </div>
        <dl className="faq-list" data-rise-group>
          {faq.map((f) => (
            <div key={f.q} className="faq-item" data-rise>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────── Contato ───────── */
export function Contact() {
  const today = new Date().getDay();
  const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const rows = days.map((d, i) => {
    const h = business.hours.find((x) => x.days.includes(i));
    return { d, i, t: h ? `${h.open.slice(0, 2).replace(/^0/, '')}h – ${h.close.slice(0, 2)}h` : 'Fechado' };
  });
  const order = [2, 3, 4, 5, 6, 0, 1];
  return (
    <section id="contato" className="contact">
      <div className="wrap contact-head">
        <p className="eyebrow" data-rise>Contato e agendamento</p>
        <Title lead="Agende o seu" script="momento" />
        <a className="btn btn--gold btn--lg" href={bookHref} {...ext} data-rise><WhatsIcon /> {business.phoneDisplay}</a>
      </div>
      <div className="wrap contact-grid">
        <div className="contact-info" data-rise-group>
          <div className="cblock" data-rise>
            <span className="cblock-h">Endereço</span>
            <p>{business.street}<br />{business.neighborhood} · {business.city} · {business.state}</p>
            <a href={mapsHref} {...ext}>Como chegar <Arrow /></a>
          </div>
          <div className="cblock" data-rise>
            <span className="cblock-h">Horário</span>
            <table className="hours">
              <tbody>
                {order.map((i) => rows[i]).map((r) => (
                  <tr key={r.d} className={r.i === today ? 'is-today' : ''}><th scope="row">{r.d}{r.i === today && <small> · hoje</small>}</th><td>{r.t}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cblock" data-rise>
            <span className="cblock-h">Redes</span>
            <a href={business.instagram.url} {...ext}>Instagram {business.instagram.handle} <Arrow /></a>
            <a href={bookHref} {...ext}>WhatsApp {business.phoneDisplay} <Arrow /></a>
          </div>
        </div>
        <div className="map" data-mirror>
          {import.meta.env.MODE === 'demo'
            ? <div className="map-demo"><Monogram className="map-mono" /><span>Mapa da clínica</span></div>
            : <iframe title={`Mapa: ${business.name}, ${business.street}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
        </div>
      </div>
    </section>
  );
}
