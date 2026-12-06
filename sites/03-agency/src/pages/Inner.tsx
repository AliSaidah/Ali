import { segments, service, howPage, examplePage, faqGroups, contactPage, contact, faq, agency, phone, wa, type Segment } from '../content';
import { SERVICE, nav } from '../routes';
import { PageHero, Split, Bullets, Cards, Rows, FaqSection, Accordion } from '../components/Page';
import { Process, Final } from '../components/Sections';
import { Offer, Example } from '../components/Sell';
import { Builder } from '../components/Builder';
import { Arrow, Dot } from '../components/Chrome';

const svc = { path: SERVICE, label: 'Sites para clínicas' };
const segRows = (list: Segment[]) => list.map((s) => ({ href: `${SERVICE}${s.slug}/`, title: s.label, text: s.short }));
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* Cabeçalho de seção simples (título + texto ao lado). */
function Head({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <div className="sec-head sec-head--split">
      <div>
        <p className="eyebrow" data-fade>{eyebrow}</p>
        <h2 className="title title--md" data-split>{title}</h2>
      </div>
      {text && <p className="body" data-fade>{text}</p>}
    </div>
  );
}

/* ---------- Sites para clínicas de estética ---------- */
export function Servico() {
  return (
    <>
      <PageHero crumbs={[svc]} title={service.title} lead={service.lead} />
      <section className="block">
        <div className="wrap">
          <Head eyebrow="Para quem é" title={<>Um site para cada tipo de <span className="nw"><em>clínica</em><Dot /></span></>} text="A estrutura muda conforme a clínica. Veja o que entra no site de cada uma." />
          <Rows items={segRows(segments)} />
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <Head eyebrow="Estrutura" title={<>O que tem em um site da <span className="nw"><em>03</em><Dot /></span></>} text="A estrutura que vende e aparece no Google, adaptada à sua clínica." />
          <Cards items={service.structure} />
        </div>
      </section>
      <Split eyebrow="Google e IAs" title={<>Feito para ser <span className="nw"><em>encontrado</em><Dot /></span></>}>
        <p className="split-lead">A paciente pesquisa o procedimento e a cidade. O site precisa estar lá, no Google, no Maps e nas respostas das IAs.</p>
        <Bullets items={service.found} />
        <p className="split-links"><a className="link-under" href="/blog/como-aparecer-no-google-maps-clinica/">Como aparecer no Google Maps <Arrow dir="right" /></a><a className="link-under" href="/blog/clinica-de-estetica-no-chatgpt/">Como aparecer no ChatGPT <Arrow dir="right" /></a></p>
      </Split>
      <Split eyebrow="Regras da saúde" title={<>Bonito e dentro das <span className="nw"><em>regras</em><Dot /></span></>}>
        <p className="split-lead">Site de clínica é publicidade em saúde, e os conselhos profissionais têm regras para isso. Todo site da 03 segue o caminho seguro:</p>
        <Bullets items={service.rules} />
        <p className="split-links"><a className="link-under" href="/blog/o-que-clinica-de-estetica-pode-colocar-no-site/">O que a clínica pode colocar no site <Arrow dir="right" /></a></p>
      </Split>
      <Split eyebrow="Entrega" title={<>O que você <span className="nw"><em>recebe</em><Dot /></span></>}>
        <Bullets items={service.receive} />
      </Split>
      <Offer />
      <FaqSection items={service.faq} idPrefix="sv" />
      <Final />
    </>
  );
}

/* ---------- Um tipo de clínica ---------- */
export function Segmento({ s }: { s: Segment }) {
  return (
    <>
      <PageHero crumbs={[svc, { path: `${SERVICE}${s.slug}/`, label: s.label }]} title={s.title} lead={s.lead} />
      <section className="block">
        <div className="wrap">
          <Head eyebrow="Páginas" title={<>Páginas que o seu site pode <span className="nw"><em>ter</em><Dot /></span></>} text="Cada procedimento com o seu endereço, as suas perguntas e o botão para agendar. Cada página é uma porta de entrada no Google." />
          <ul className="tabs">
            {s.pages.map((p, i) => (
              <li key={p} className="tab" data-fade>
                <span className="tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="tab-name">{p}</span>
                <span className="tab-url">suaclinica.com.br/<b>{slug(p)}</b></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Split eyebrow="Google" title={<>Como a paciente encontra <span className="nw"><em>você</em><Dot /></span></>}>
        <p className="split-lead">Buscas como estas levam pacientes para clínicas todos os dias. O site é montado para responder a cada uma:</p>
        <ul className="searches">
          {s.search.map((q) => (
            <li key={q}><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>{q}</li>
          ))}
        </ul>
      </Split>
      <Split eyebrow="Regras da saúde" title={<>Quem atende, com <span className="nw"><em>registro</em><Dot /></span></>}>
        <p className="split-lead">{s.who}</p>
        <Bullets items={service.rules.slice(0, 4)} />
      </Split>
      <FaqSection items={s.faq} idPrefix={`sg-${s.slug}`} />
      <section className="block">
        <div className="wrap">
          <Head eyebrow="Outras clínicas" title={<>Outros tipos de <span className="nw"><em>clínica</em><Dot /></span></>} />
          <Rows items={segRows(segments.filter((x) => x.slug !== s.slug))} />
        </div>
      </section>
      <Final />
    </>
  );
}

/* ---------- Como funciona ---------- */
export function Como() {
  return (
    <>
      <PageHero crumbs={[{ path: '/como-funciona/', label: 'Como funciona' }]} title={howPage.title} lead={howPage.lead} />
      <Process />
      <Split eyebrow="Do que a gente precisa" title={<>Pouca coisa para <span className="nw"><em>começar</em><Dot /></span></>}>
        <div className="need">
          {howPage.need.map((g) => (
            <div key={g.title} className="need-col">
              <h3 className="need-title">{g.title}</h3>
              <Bullets items={g.items} />
            </div>
          ))}
        </div>
      </Split>
      <Builder />
      <Offer />
      <FaqSection items={howPage.faq} idPrefix="cf" />
      <Final />
    </>
  );
}

/* ---------- Exemplo ---------- */
export function ExemploPage() {
  return (
    <>
      <PageHero crumbs={[{ path: '/exemplo/', label: 'Exemplo' }]} title={examplePage.title} lead={examplePage.lead} cta={false} />
      <Example bare />
      <section className="block">
        <div className="wrap">
          <Head eyebrow="Detalhes" title={<>O que tem nesse <span className="nw"><em>site</em><Dot /></span></>} text="Cada site da 03 tem uma ideia visual própria. Nesse, o conceito da clínica (mente, face e corpo) guia tudo." />
          <Cards items={examplePage.features} />
        </div>
      </section>
      <Final />
    </>
  );
}

/* ---------- Perguntas frequentes ---------- */
export function Perguntas() {
  return (
    <>
      <PageHero crumbs={[{ path: '/perguntas-frequentes/', label: 'Perguntas frequentes' }]} title={[[{ t: 'Perguntas' }], [{ t: 'frequentes', em: true }, { dot: true }]]} lead="As dúvidas que as clínicas mais mandam antes de pedir a prévia. Não achou a sua? Pergunte pelo WhatsApp." />
      {faqGroups.map((g, gi) => (
        <section key={g.title} className="faq faq--group">
          <div className="wrap faq-grid">
            <div className="sec-head">
              <p className="eyebrow" data-fade>{String(gi + 1).padStart(2, '0')}</p>
              <h2 className="title title--md" data-split>{g.title}<Dot /></h2>
            </div>
            <div data-fade><Accordion items={g.items} idPrefix={`pf${gi}`} /></div>
          </div>
        </section>
      ))}
      <Final />
    </>
  );
}

/* ---------- Contato ---------- */
export function Contato() {
  return (
    <>
      <PageHero crumbs={[{ path: '/contato/', label: 'Contato' }]} title={contactPage.title} lead={contactPage.lead} cta={false}>
        <a className="wa-big" href={contact.href} target="_blank" rel="noopener noreferrer">
          <span className="wa-big-label">WhatsApp</span>
          <span className="wa-big-num">{phone}</span>
          <Arrow />
        </a>
      </PageHero>
      <Split eyebrow="O que mandar" title={<>Só isso para <span className="nw"><em>começar</em><Dot /></span></>}>
        <Bullets items={contactPage.send} />
        <p className="split-links"><a className="btn btn--violet" href={contact.href} target="_blank" rel="noopener noreferrer">Mandar no WhatsApp <Arrow /></a></p>
      </Split>
      <Split eyebrow="Onde estamos" title={<>Rio Preto para o <span className="nw"><em>Brasil</em><Dot /></span></>}>
        <p className="split-lead">{agency.location}</p>
        <p className="split-text">Prévia, ajustes e publicação são feitos à distância, pelo WhatsApp. Se você preferir conversar por chamada, é só pedir.</p>
        <p className="split-links"><a className="link-under" href={wa('Olá! Vim pelo site da 03 Agency e gostaria de um orçamento para o site da minha clínica.')} target="_blank" rel="noopener noreferrer">Pedir orçamento <Arrow dir="right" /></a></p>
      </Split>
      <FaqSection items={[faq[6], faq[0], faq[1]]} idPrefix="ct" />
    </>
  );
}

/* ---------- 404 ---------- */
export function NotFound() {
  return (
    <>
      <PageHero crumbs={[]} title={[[{ t: 'Página não' }], [{ t: 'encontrada', em: true }, { dot: true }]]} lead="Esse endereço não existe (ou mudou). Veja as páginas principais da 03:" />
      <section className="block">
        <div className="wrap"><Rows items={nav.map((n) => ({ href: n.path, title: n.label }))} /></div>
      </section>
    </>
  );
}
