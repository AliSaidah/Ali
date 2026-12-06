import { segments, phone, type Segment } from './content';
import { posts, type Post } from './posts';

export type PageKey = 'home' | 'servico' | 'segmento' | 'como' | 'exemplo' | 'perguntas' | 'blog' | 'post' | 'contato' | 'notfound';

export type Route = {
  path: string;          // sempre com barra no fim (ex.: /contato/)
  page: PageKey;
  title: string;         // <title> (até ~60 caracteres)
  description: string;   // meta description (até ~155 caracteres)
  label?: string;        // nome na trilha de navegação
  parent?: { path: string; label: string };
  segment?: Segment;
  post?: Post;
  sitemap?: { priority: number; changefreq: string };
};

export const SERVICE = '/sites-para-clinicas-de-estetica/';

export const nav = [
  { path: SERVICE, label: 'Sites para clínicas' },
  { path: '/como-funciona/', label: 'Como funciona' },
  { path: '/exemplo/', label: 'Exemplo' },
  { path: '/blog/', label: 'Blog' },
  { path: '/perguntas-frequentes/', label: 'Perguntas' },
  { path: '/contato/', label: 'Contato' },
];

const service = { path: SERVICE, label: 'Sites para clínicas' };
const blog = { path: '/blog/', label: 'Blog' };

export const routes: Route[] = [
  {
    path: '/', page: 'home',
    title: '03 Agency · Sites para Clínicas de Estética',
    description: 'Sites para clínicas de estética em todo o Brasil, com base em São José do Rio Preto (SP). Página por procedimento, WhatsApp e SEO local. Prévia no mesmo dia.',
    sitemap: { priority: 1, changefreq: 'weekly' },
  },
  {
    path: SERVICE, page: 'servico', label: 'Sites para clínicas',
    title: 'Sites para Clínicas de Estética em Todo o Brasil | 03 Agency',
    description: 'A 03 Agency cria sites sob medida para clínicas de estética: página por procedimento, equipe com registro, WhatsApp, SEO local e regras da saúde.',
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  },
  ...segments.map<Route>((s) => ({
    path: `${SERVICE}${s.slug}/`, page: 'segmento', label: s.label, parent: service, segment: s,
    title: s.seoTitle, description: s.description,
    sitemap: { priority: 0.8, changefreq: 'monthly' },
  })),
  {
    path: '/como-funciona/', page: 'como', label: 'Como funciona',
    title: 'Como Funciona: da Prévia Grátis ao Site no Ar | 03 Agency',
    description: 'Veja como a 03 Agency cria o site da sua clínica: prévia grátis no mesmo dia, ajustes com você e publicação no seu domínio. Você só paga se aprovar.',
    sitemap: { priority: 0.8, changefreq: 'monthly' },
  },
  {
    path: '/exemplo/', page: 'exemplo', label: 'Exemplo',
    title: 'Exemplo de Site para Clínica de Estética | 03 Agency',
    description: 'Veja um site de clínica feito pela 03 Agency: abertura animada, serviços por frente, galeria do espaço e contato, no computador e no celular.',
    sitemap: { priority: 0.7, changefreq: 'monthly' },
  },
  {
    path: '/perguntas-frequentes/', page: 'perguntas', label: 'Perguntas frequentes',
    title: 'Perguntas Frequentes sobre Sites para Clínicas | 03 Agency',
    description: 'Prévia, preço, domínio, regras dos conselhos, Google e IAs: as dúvidas mais comuns de clínicas de estética sobre o site feito pela 03 Agency.',
    sitemap: { priority: 0.7, changefreq: 'monthly' },
  },
  {
    path: '/blog/', page: 'blog', label: 'Blog',
    title: 'Blog: Site, Google e IA para Clínicas de Estética | 03 Agency',
    description: 'Artigos para donos de clínicas de estética: regras da saúde no site, Google Maps, ChatGPT, Instagram e o que um bom site de clínica precisa ter.',
    sitemap: { priority: 0.7, changefreq: 'weekly' },
  },
  ...posts.map<Route>((p) => ({
    path: `/blog/${p.slug}/`, page: 'post', label: p.title, parent: blog, post: p,
    title: `${p.seoTitle ?? p.title} | 03 Agency`.length <= 62 ? `${p.seoTitle ?? p.title} | 03 Agency` : (p.seoTitle ?? p.title),
    description: p.description,
    sitemap: { priority: 0.6, changefreq: 'yearly' },
  })),
  {
    path: '/contato/', page: 'contato', label: 'Contato',
    title: 'Contato e WhatsApp | 03 Agency · Sites para Clínicas',
    description: `Fale com a 03 Agency pelo WhatsApp ${phone}. Base em São José do Rio Preto (SP), atendemos clínicas de estética em todo o Brasil.`,
    sitemap: { priority: 0.7, changefreq: 'monthly' },
  },
  {
    path: '/404/', page: 'notfound',
    title: 'Página não encontrada | 03 Agency',
    description: 'Esta página não existe. Veja como funciona o site para clínicas de estética da 03 Agency ou peça a sua prévia grátis.',
  },
];

export const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (path: string) => routes.find((r) => r.path === normalize(path)) ?? routes.find((r) => r.page === 'notfound')!;
