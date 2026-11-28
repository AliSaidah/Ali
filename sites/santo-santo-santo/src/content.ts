// Conteúdo real da loja Santo Santo Santo (santosantosanto.com.br), coletado do site em 28/11/2026.
// Produtos, preços, links, textos e contatos são da própria loja. Fotos: da loja (Nuvemshop).
// Preços mudam: confira com a cliente antes de publicar.

const STORE = 'https://www.santosantosanto.com.br';

export const site = {
  name: 'Santo Santo Santo',
  tagline: 'Presentes com Fé',
  mission: 'Testemunhar a Fé, o Amor, a Esperança e a Alegria pelo mundo através dos nossos produtos.',
  campaign: 'Sempre perto. Sempre presente.', // campanha de 10 anos (banner da loja)
  years: 10,
  store: STORE,
  whatsapp: '5517981114041',
  phone: '(17) 98111-4041',
  email: 'site@santosantosanto.com.br',
  instagram: { handle: '@santosantosanto.oficial', url: 'https://instagram.com/santosantosanto.oficial' },
  facebook: 'https://www.facebook.com/santosantosanto.oficial/',
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const contactHref = wa('Olá! Vi o site da Santo Santo Santo e gostaria de ajuda para escolher um presente.');

export const benefits = [
  { icon: 'truck', title: 'Entregamos para todo o Brasil', text: 'Enviamos para qualquer cidade do país.' },
  { icon: 'card', title: '3x sem juros', text: 'Nos cartões de crédito.' },
  { icon: 'gift', title: 'Frete grátis', text: 'A partir de R$ 300 para o Sudeste (até 500 g).' },
  { icon: 'chat', title: 'Dúvidas?', text: `Fale com a gente: ${'(17) 98111-4041'}.` },
] as const;

export type Product = { name: string; price: number; was?: number; photo: string; alt: string; href: string };
const p = (name: string, price: number, photo: string, slug: string, alt: string, was?: number): Product =>
  ({ name, price, was, photo: `/fotos/${photo}`, alt, href: `${STORE}/produtos/${slug}/` });

export const bestSellers: Product[] = [
  p('Terço do Casal', 79, 'terco-do-casal', 'terco-do-casal', 'Mãos segurando dois terços de madeira com medalhas', 123),
  p('Pulseira A Grande História de Jesus', 49, 'pulseira-historia-de-jesus', 'pulseira-a-grande-historia-de-jesus', 'Pulseira de cordão com pingentes no pulso'),
  p('Colar Espírito Santo de Madrepérola', 99, 'colar-espirito-santo', 'colar-espirito-santo-de-madreperola-no-fio-de-nylon', 'Colar com pomba do Espírito Santo em madrepérola'),
  p('Mini Jesus Sentadinho Presença Divina', 19.9, 'mini-jesus', 'mini-jesus-sentadinho-presenca-divina-u5r21', 'Pequena imagem de Jesus sentado sobre um móvel'),
  p('Bracelete Inox São Bento Fé e Proteção', 94.9, 'bracelete-sao-bento', 'bracelete-inox-sao-bento-fe-e-protecao-1m351', 'Bracelete de inox com medalha de São Bento'),
  p('Santitas · Coleção Surpresa', 99.9, 'santitas', 'santitas', 'Santinha de madeira pintada na palma da mão'),
  p('Pulseira Fio de São Bento', 39, 'pulseira-fio-sao-bento', 'pulseira-fio-de-sao-bento', 'Pulseira de fio vermelho com medalha de São Bento'),
  p('Colar de cristal com inicial do nome', 99, 'colar-inicial', 'colar-de-cristal-com-letra-inicial-do-nome-na-cor-creme', 'Colar de cristal com pingente de letra inicial'),
];

export const christmas: Product[] = [
  p('Cúpula Sagrada Família Luz Divina', 149.9, 'cupula-luz-divina', 'cupula-sagrada-familia-luz-divina-1306i', 'Sagrada Família em cúpula de vidro com base rosa, diante da árvore de Natal'),
  p('Presépio Sagrada Família em Resina', 349, 'presepio-resina', 'presepio-sagrada-familia-em-resina-e9qni', 'Presépio branco em resina com Reis Magos'),
  p('Presépio Rose em Cúpula de Vidro', 834.9, 'presepio-rose-cupula', 'presepio-sagrada-familia-com-reis-magos-em-cupula-de-vidro-copia-dvlt9', 'Presépio em tom rose dentro de cúpula de vidro'),
  p('Presépio Rose', 484.9, 'presepio-rose', 'presepio-rose-yswls', 'Presépio em tom rose com animais'),
  p('Sagrada Família em Cerâmica com Luz LED', 209, 'sagrada-familia-led', 'sagrada-familia-em-ceramica-com-luz-led-nr55p', 'Sagrada Família em cerâmica branca iluminada'),
  p('Presépio Sagrada Família em Porcelana', 299.9, 'presepio-porcelana', 'presepio-sagrada-familia-em-porcelana-1se2c', 'Presépio de porcelana com estrela e luzes'),
  p('Presépio Torre Medieval em Resina', 399, 'presepio-torre-medieval', 'presepio-torre-medieval-em-resina-sagrada-familia-e-reis-magos-fn71x', 'Presépio em torres medievais com Sagrada Família e Reis Magos'),
  p('Kit Reis Magos · Incenso Bíblico', 139.9, 'kit-reis-magos', 'kit-reis-magos-incenso-biblico', 'Kit de incensos bíblicos dos Reis Magos'),
];

export const collections = [
  { title: 'Terços e dezenas', note: 'Devoção e fé', photo: '/fotos/terco-do-casal', href: `${STORE}/tercos/` },
  { title: 'Pulseiras', note: 'Beleza e significado', photo: '/fotos/pulseira-fio-pingentes', href: `${STORE}/pulseiras-feminina/` },
  { title: 'Colares', note: 'Para levar perto do coração', photo: '/fotos/colar-pai-nosso', href: `${STORE}/colares-feminino/` },
  { title: 'Imagens', note: 'Para o oratório e a casa', photo: '/fotos/presepio-porcelana', href: `${STORE}/imagens1/` },
  { title: 'Coleção Guadalupe', note: 'Nossa Senhora de Guadalupe', photo: '/fotos/kit-bolsa-guadalupe', href: `${STORE}/colecao-nossa-senhora-guadalupe/` },
  { title: 'Presentes até R$ 50', note: 'Pequenos gestos de fé', photo: '/fotos/cruz-de-mao', href: `${STORE}/presentes-de-ate-r-5000/` },
];

export const quickLinks = [
  { label: 'Mais vendidos', href: `${STORE}/mais-vendidos/` },
  { label: 'Natal', href: `${STORE}/natal/` },
  { label: 'Lançamentos', href: `${STORE}/lancamentos/` },
  { label: "Kit's exclusivos", href: `${STORE}/kit-exclusivo/` },
  { label: 'Infantil', href: `${STORE}/infantil/` },
  { label: 'Bíblias e livros', href: `${STORE}/biblias/` },
  { label: 'Todos os produtos', href: `${STORE}/produtos/` },
];

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
// Mesma regra da loja: até 3x sem juros, com parcela mínima de cerca de R$ 45.
export const installments = (n: number) => {
  const k = Math.min(3, Math.floor(n / 45));
  return k >= 2 ? `ou ${k}x de ${brl(n / k)} sem juros` : '';
};

// Modo prévia de proposta (03 Agency). Quando a cliente comprar: enabled = false e tire a meta robots.
export const preview = { enabled: true, agency: '03 Agency', whatsapp: '5511932114092' };
