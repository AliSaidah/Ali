import { useCallback, useState } from 'react';
import { business, hero, photos, bookHref } from '../content';
import { Monogram, Arrow, WhatsIcon } from './Brand';
import { FogMirror } from './FogMirror';
import { scrollToTarget } from '../lib/motion';

export function Hero() {
  const [wiped, setWiped] = useState(false);
  const onWiped = useCallback(() => setWiped(true), []);
  return (
    <section id="inicio" className="hero">
      <div className="hero-light" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow" data-hero-fade><span className="eyebrow-rule" />{hero.eyebrow}</p>
          <Monogram className="hero-mono" draw title={`Monograma ${business.name}`} />
          <h1 className="hero-title">
            <span className="hero-line" data-hero-line>{hero.title[0]}</span>
            <span className="hero-line hero-line--in" data-hero-line>{hero.title[1].replace('.', '')}<i className="dot">.</i></span>
            <span className="hero-script" data-hero-script>{hero.script}</span>
            <span className="sr-only"> · {business.name}, estética facial e corporal em {business.city}</span>
          </h1>
          <p className="hero-lead" data-hero-fade>{hero.lead}</p>
          <div className="hero-ctas" data-hero-fade>
            <a className="btn btn--gold" href={bookHref} target="_blank" rel="noopener noreferrer"><WhatsIcon /> Agendar pelo WhatsApp</a>
            <a className="btn btn--line" href="#rituais" onClick={(e) => { e.preventDefault(); scrollToTarget('#rituais'); }}>Ver os cuidados <Arrow /></a>
          </div>
        </div>
        <figure className="hero-figure" data-hero-mirror>
          <FogMirror src={photos.spa} alt="Velas acesas, toalhas enroladas com fita dourada, orquídea e tigela de porcelana com pétalas" position="50% 60%" onWiped={onWiped} />
          <figcaption className="hero-cap">
            <span className={`hero-hint ${wiped ? 'is-gone' : ''}`}><span className="hint-ring" aria-hidden="true" />Passe o dedo no espelho</span>
            <span className={`hero-capText ${wiped ? 'is-on' : ''}`}><em>Day Spa</em> {hero.mirrorCaption}</span>
          </figcaption>
        </figure>
      </div>
      <ul className="wrap hero-facts" aria-label="Informações da clínica">
        <li><span>Endereço</span>{business.street} · {business.neighborhood}</li>
        <li><span>Horário</span>Ter a sex 9h–20h · Sáb 9h–16h</li>
        <li><span>WhatsApp</span><a href={bookHref} target="_blank" rel="noopener noreferrer">{business.phoneDisplay}</a></li>
      </ul>
    </section>
  );
}
