import { business, monogram } from '../content';

/** Monograma em escrita. `draw` liga o traço que se escreve (animado no Hero). */
export function Monogram({ className = '', draw = false, title }: { className?: string; draw?: boolean; title?: string }) {
  return (
    <svg className={`mono ${draw ? 'mono--draw' : ''} ${className}`} viewBox={monogram.viewBox} role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id="gold-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8A6A2A" />
          <stop offset="0.38" stopColor="#D9B867" />
          <stop offset="0.52" stopColor="#F3DFA6" />
          <stop offset="0.7" stopColor="#B88E3E" />
          <stop offset="1" stopColor="#7A5C22" />
        </linearGradient>
      </defs>
      {monogram.paths.map((d, i) => (
        <path key={i} d={d} className="mono-fill" fill="url(#gold-ink)" />
      ))}
      {draw && monogram.paths.map((d, i) => (
        <path key={`s${i}`} d={d} className="mono-stroke" fill="none" stroke="url(#gold-ink)" strokeWidth="1.1" pathLength={1} />
      ))}
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <span className="wordmark-name">{business.name.normalize('NFD').replace(/[̀-ͯ]/g, '')}</span>
      <span className="wordmark-line">{business.logoLine}</span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
      <path fill="currentColor" d="M12 2.2A9.7 9.7 0 0 0 3.7 16.9L2.4 21.6l4.8-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

/** Fio de ouro: divisor que se desenha do centro para fora. */
export function Fio({ className = '' }: { className?: string }) {
  return (
    <div className={`fio ${className}`} data-fio aria-hidden="true">
      <span className="fio-line fio-line--l" />
      <svg className="fio-gem" viewBox="0 0 20 20"><path d="M10 1 L13 10 L10 19 L7 10 Z" /><path d="M1 10 L10 8 L19 10 L10 12 Z" opacity=".55" /></svg>
      <span className="fio-line fio-line--r" />
    </div>
  );
}

/** Título com uma palavra em escrita sobreposta (assinatura tipográfica do site). */
export function Title({ lead, script, as: Tag = 'h2', className = '' }: { lead: string; script: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag className={`title ${className}`}>
      <span className="title-lead" data-write>{lead}</span>
      <span className="title-script" data-ink>{script}</span>
    </Tag>
  );
}
