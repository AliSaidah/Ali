// Gera o <head> de cada página na pré-renderização (título, descrição, canonical, Open Graph
// e dados estruturados JSON-LD) e o llms.txt (resumo do site para as IAs).
import { agency, faq, steps, included, segments, service, howPage, faqGroups, examplePage, phone } from './content';
import { posts, readMinutes } from './posts';
import { routes, SERVICE, type Route } from './routes';

const URL = agency.siteUrl.replace(/\/$/, '');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p: string) => `${URL}${p}`;

const ORG_ID = `${URL}/#agencia`;
const org = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: agency.name,
  description: 'Sites sob medida para clínicas de estética em todo o Brasil, com base em São José do Rio Preto (SP): página por procedimento, WhatsApp, SEO local e regras da saúde.',
  url: `${URL}/`,
  logo: abs('/apple-touch-icon.png'),
  image: abs('/og-03.jpg'),
  telephone: `+${agency.whatsapp}`,
  address: { '@type': 'PostalAddress', addressLocality: agency.city, addressRegion: agency.state, addressCountry: 'BR' },
  areaServed: [{ '@type': 'Country', name: 'Brasil' }, { '@type': 'City', name: agency.city, containedInPlace: { '@type': 'State', name: 'São Paulo' } }],
  contactPoint: { '@type': 'ContactPoint', telephone: `+${agency.whatsapp}`, contactType: 'sales', areaServed: 'BR', availableLanguage: 'Portuguese' },
  knowsAbout: ['Criação de sites para clínicas de estética', 'SEO local', 'GEO (otimização para respostas de IA)', 'Publicidade em saúde', 'Agendamento pelo WhatsApp'],
  slogan: 'Você vê o seu site pronto. Depois decide.',
  makesOffer: segments.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Site para ${s.label.toLowerCase()}`, url: abs(`${SERVICE}${s.slug}/`) } })),
};
const website = { '@type': 'WebSite', '@id': `${URL}/#site`, name: agency.name, url: `${URL}/`, inLanguage: 'pt-BR', publisher: { '@id': ORG_ID } };

const faqLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

function crumbs(r: Route) {
  const list = [{ name: 'Início', url: `${URL}/` }];
  if (r.parent) list.push({ name: r.parent.label, url: abs(r.parent.path) });
  if (r.label) list.push({ name: r.label, url: abs(r.path) });
  return { '@type': 'BreadcrumbList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) };
}

const serviceLd = (name: string, description: string, path: string, audience: string) => ({
  '@type': 'Service', name, description, url: abs(path), serviceType: 'Criação de sites',
  provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Brasil' },
  audience: { '@type': 'BusinessAudience', audienceType: audience },
});

function schema(r: Route): object[] {
  const out: object[] = [org, website];
  const page = { '@type': r.page === 'contato' ? 'ContactPage' : r.page === 'perguntas' ? 'FAQPage' : 'WebPage', '@id': `${abs(r.path)}#pagina`, url: abs(r.path), name: r.title, description: r.description, inLanguage: 'pt-BR', isPartOf: { '@id': `${URL}/#site` }, about: { '@id': ORG_ID } };
  if (r.page !== 'perguntas' && r.page !== 'post') out.push(page);
  if (r.page !== 'home' && r.page !== 'notfound') out.push(crumbs(r));
  switch (r.page) {
    case 'home':
      out.push({ '@type': 'HowTo', name: 'Como funciona o site da 03 Agency', step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })) });
      out.push(faqLd(faq));
      break;
    case 'servico':
      out.push(serviceLd('Sites para clínicas de estética', r.description, r.path, 'Clínicas de estética'));
      out.push(faqLd(service.faq));
      break;
    case 'segmento':
      out.push(serviceLd(`Site para ${r.segment!.label.toLowerCase()}`, r.description, r.path, `Clínicas de ${r.segment!.label.toLowerCase()}`));
      out.push(faqLd(r.segment!.faq));
      break;
    case 'como':
      out.push({ '@type': 'HowTo', name: 'Como a 03 Agency cria o site da clínica', description: howPage.lead, step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })) });
      out.push(faqLd(howPage.faq));
      break;
    case 'perguntas':
      out.push({ ...faqLd(faqGroups.flatMap((g) => g.items)), '@id': `${abs(r.path)}#pagina`, url: abs(r.path), name: r.title, inLanguage: 'pt-BR' });
      break;
    case 'blog':
      out.push({ '@type': 'Blog', name: 'Blog da 03 Agency', url: abs(r.path), inLanguage: 'pt-BR', publisher: { '@id': ORG_ID }, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.slug}/`), datePublished: p.date })) });
      break;
    case 'post': {
      const p = r.post!;
      out.push({
        '@type': 'BlogPosting', '@id': `${abs(r.path)}#artigo`, headline: p.title, description: p.description, abstract: p.summary,
        inLanguage: 'pt-BR', image: abs('/og-03.jpg'), datePublished: p.date, dateModified: p.date,
        timeRequired: `PT${readMinutes(p)}M`, articleSection: p.tag,
        author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, mainEntityOfPage: abs(r.path),
      });
      out.push(faqLd(p.faq));
      break;
    }
  }
  return out;
}

export function headFor(r: Route, extra = '') {
  const url = abs(r.path);
  const isPost = r.page === 'post';
  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    r.page === 'notfound' ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    r.page === 'notfound' ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${isPost ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${agency.name}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs('/og-03.jpg')}" />`,
    `<meta property="og:image:alt" content="03 Agency · Sites para clínicas de estética" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    isPost ? `<meta property="article:published_time" content="${r.post!.date}" />` : '',
    agency.googleVerification ? `<meta name="google-site-verification" content="${esc(agency.googleVerification)}" />` : '',
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema(r) }).replace(/</g, '\\u003c')}</script>`,
    extra,
  ];
  return tags.filter(Boolean).join('\n    ');
}

/* llms.txt: o site inteiro resumido em texto simples, com links para as páginas. */
export function llmsTxt() {
  const link = (r: Route) => `- [${r.label ?? r.title}](${abs(r.path)}): ${r.description}`;
  const of = (page: Route['page']) => routes.filter((r) => r.page === page);
  return `# ${agency.name}

> Sites sob medida para clínicas de estética em todo o Brasil. ${agency.location} Prévia grátis no mesmo dia: a clínica só paga se aprovar.

A 03 Agency cria sites para clínicas de estética (harmonização facial, dermatologia estética, estética corporal e clínicas integradas): uma página por procedimento, equipe com nome e registro do conselho, perguntas frequentes, agendamento pelo WhatsApp, mapa, SEO local e textos que as IAs conseguem citar. Todo site segue as regras de publicidade em saúde: sem antes e depois, sem promessa de resultado, sem preço como chamariz e sem depoimento de paciente.

## Páginas principais
${[...of('servico'), ...of('como'), ...of('exemplo'), ...of('perguntas'), ...of('contato')].map(link).join('\n')}

## Sites por tipo de clínica
${of('segmento').map(link).join('\n')}

## Como funciona
${steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n')}

## O que vem em todo site
${included.map((i) => `- **${i.title}**: ${i.text}`).join('\n')}

## Exemplo
${examplePage.lead}

## Perguntas frequentes
${faqGroups.flatMap((g) => g.items).map((f) => `- **${f.q}** ${f.a}`).join('\n')}

## Blog
${of('post').map(link).join('\n')}

## Contato
- WhatsApp: ${phone} (https://wa.me/${agency.whatsapp})
- Base: ${agency.city} (${agency.state}), Brasil. Atendimento à distância em todo o país.
- Site: ${URL}/
`;
}
