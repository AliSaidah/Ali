// Pré-renderiza cada página em HTML próprio (pronto para o Google e para os robôs de IA, que não
// rodam JavaScript) e gera sitemap.xml, robots.txt, llms.txt, 404.html, _headers e um relatório de SEO.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, routes, headFor, llmsTxt, agency } = await import(path.join(root, 'dist-ssr/entry-server.js'));
const URL = agency.siteUrl.replace(/\/$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Pré-carrega a fonte dos títulos (Oxanium, latim) para o texto grande aparecer rápido.
const assets = fs.readdirSync(path.join(dist, 'assets'));
const display = assets.find((f) => /^oxanium-latin-wght-normal.*\.woff2$/.test(f));
const preload = display ? `<link rel="preload" href="/assets/${display}" as="font" type="font/woff2" crossorigin />` : '';

const fileOf = (r) => (r.page === 'notfound' ? path.join(dist, '404.html') : path.join(dist, r.path, 'index.html'));
for (const r of routes) {
  const html = template
    .replace('<!--head-->', headFor(r, preload))
    .replace('<div id="root"></div>', `<div id="root">${render(r.path)}</div>`);
  fs.mkdirSync(path.dirname(fileOf(r)), { recursive: true });
  fs.writeFileSync(fileOf(r), html);
}
fs.rmSync(path.join(dist, '404'), { recursive: true, force: true });

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const listed = routes.filter((r) => r.sitemap);
const urls = listed.map((r) => `  <url>\n    <loc>${URL}${r.path}</loc>\n    <lastmod>${r.post ? r.post.date : today}</lastmod>\n    <changefreq>${r.sitemap.changefreq}</changefreq>\n    <priority>${r.sitemap.priority.toFixed(1)}</priority>\n  </url>`);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

// robots.txt: o Google e as IAs podem ler tudo (busca e respostas citando o site).
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n\n${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${URL}/sitemap.xml\n`);

// llms.txt
fs.writeFileSync(path.join(dist, 'llms.txt'), llmsTxt());

// _headers (Cloudflare Pages): arquivos com hash ficam em cache por 1 ano.
fs.writeFileSync(path.join(dist, '_headers'), `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);

console.log(`pré-renderizado: ${routes.length} páginas, sitemap (${listed.length} endereços), robots.txt, llms.txt, _headers → ${URL}`);

// Relatório de SEO: confere o básico em cada página.
const problems = [];
const seenT = new Map(), seenD = new Map();
for (const r of listed) {
  const html = fs.readFileSync(fileOf(r), 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const noAlt = (html.match(/<img(?![^>]*\salt=")[^>]*>/g) || []).length;
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].forEach((m) => { try { JSON.parse(m[1]); } catch { problems.push(`${r.path}: JSON-LD inválido`); } });
  const links = [...html.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]).filter((h) => !h.startsWith('/assets/') && !/\.(svg|png|jpg|xml|txt)$/.test(h));
  links.forEach((h) => { if (!routes.some((x) => x.path === h)) problems.push(`${r.path}: link quebrado ${h}`); });
  const t = title.replace(/&amp;/g, '&'), d = desc.replace(/&amp;/g, '&');
  if (t.length > 62) problems.push(`${r.path}: título com ${t.length} caracteres`);
  if (d.length < 70 || d.length > 160) problems.push(`${r.path}: descrição com ${d.length} caracteres`);
  if (h1 !== 1) problems.push(`${r.path}: ${h1} títulos h1`);
  if (noAlt) problems.push(`${r.path}: ${noAlt} imagem(ns) sem alt`);
  if (seenT.has(t)) problems.push(`${r.path}: título repetido de ${seenT.get(t)}`); else seenT.set(t, r.path);
  if (seenD.has(d)) problems.push(`${r.path}: descrição repetida de ${seenD.get(d)}`); else seenD.set(d, r.path);
}
console.log(problems.length ? `SEO: ${problems.length} aviso(s)\n- ${[...new Set(problems)].join('\n- ')}` : 'SEO: todas as páginas passaram (título, descrição, h1, alt, JSON-LD, links internos).');
