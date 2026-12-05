// Pré-renderiza a página (HTML pronto para o Google e para os robôs de IA, que não rodam
// JavaScript) e gera o <head> de SEO, dados estruturados, sitemap.xml, robots.txt e llms.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, agency, faq, steps, included, hero } = await import(path.join(root, 'dist-ssr/entry-server.js'));
const URL = agency.siteUrl.replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const title = '03 Agency · Sites para clínicas de estética';
const description = 'Sites para clínicas de estética em todo o Brasil, com base em São José do Rio Preto (SP). Página por procedimento, WhatsApp e SEO local. Prévia no mesmo dia.';

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${URL}/#agencia`,
      name: agency.name,
      description,
      url: `${URL}/`,
      logo: `${URL}/apple-touch-icon.png`,
      image: `${URL}/og-03.jpg`,
      telephone: `+${agency.whatsapp}`,
      address: { '@type': 'PostalAddress', addressLocality: agency.city, addressRegion: agency.state, addressCountry: 'BR' },
      areaServed: [{ '@type': 'Country', name: 'Brasil' }, { '@type': 'City', name: agency.city, containedInPlace: { '@type': 'State', name: 'São Paulo' } }],
      contactPoint: { '@type': 'ContactPoint', telephone: `+${agency.whatsapp}`, contactType: 'sales', areaServed: 'BR', availableLanguage: 'Portuguese' },
      knowsAbout: ['Criação de sites para clínicas de estética', 'SEO local', 'GEO (otimização para respostas de IA)', 'Agendamento pelo WhatsApp'],
      slogan: 'Você vê o seu site pronto. Depois decide.',
      makesOffer: { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Site sob medida para clínica de estética', serviceType: 'Criação de sites', audience: { '@type': 'Audience', audienceType: 'Clínicas de estética' } } },
    },
    { '@type': 'WebSite', '@id': `${URL}/#site`, name: agency.name, url: `${URL}/`, inLanguage: 'pt-BR', publisher: { '@id': `${URL}/#agencia` } },
    {
      '@type': 'HowTo', name: 'Como funciona o site da 03 Agency',
      step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
    },
    { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

const head = [
  `<title>${esc(title)}</title>`,
  `<meta name="description" content="${esc(description)}" />`,
  `<meta name="robots" content="index, follow, max-image-preview:large" />`,
  `<link rel="canonical" href="${URL}/" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:site_name" content="${agency.name}" />`,
  `<meta property="og:locale" content="pt_BR" />`,
  `<meta property="og:title" content="${esc(title)}" />`,
  `<meta property="og:description" content="${esc(description)}" />`,
  `<meta property="og:url" content="${URL}/" />`,
  `<meta property="og:image" content="${URL}/og-03.jpg" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  agency.googleVerification ? `<meta name="google-site-verification" content="${esc(agency.googleVerification)}" />` : '',
  `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
].filter(Boolean).join('\n    ');

const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'index.html'), tpl.replace('<!--head-->', head).replace('<div id="root"></div>', `<div id="root">${render()}</div>`));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${URL}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`);

// Robôs: o Google e as IAs podem ler tudo (busca e respostas citando o site).
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\n${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${URL}/sitemap.xml\n`);

// llms.txt: resumo do site em texto simples para assistentes de IA.
const llms = `# ${agency.name}

> ${description}

A 03 Agency cria sites sob medida para clínicas de estética. ${agency.location} ${hero.lead}

## Como funciona
${steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n')}

## O que vem em todo site
${included.map((i) => `- **${i.title}**: ${i.text}`).join('\n')}

## Perguntas frequentes
${faq.map((f) => `- **${f.q}** ${f.a}`).join('\n')}

## Onde estamos
${agency.location}

## Contato
- WhatsApp: +${agency.whatsapp} (https://wa.me/${agency.whatsapp})
- Site: ${URL}/
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('pré-renderizado: index.html, sitemap.xml, robots.txt, llms.txt →', URL);
