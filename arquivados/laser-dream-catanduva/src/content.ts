// Conteúdo real da Laser Dream Catanduva (Instagram @laserdream.catanduva e site da rede), reunido no PDF da
// 03 Agency em 09/12/2026. Nada aqui é inventado. Itens marcados CONFIRMAR precisam de resposta da unidade.
// Regras: sem preço (a Black Friday venceu em 30/11), sem antes e depois, sem promessa de resultado,
// sem depoimento e sem foto de pessoa (só a logo e as artes de Natal sem rosto).

import natalArte from './assets/natal-laserdream.jpg';

export const site = {
  brand: 'Laser Dream',
  name: 'Laser Dream Catanduva',
  unit: 'Catanduva',
  area: 'Depilação a laser',
  city: 'Catanduva',
  state: 'SP',
  address: 'R. Manaus, 865',
  district: 'Centro',
  cep: '15801-230',
  addressFull: 'R. Manaus, 865 · Centro · Catanduva, SP',
  whatsapp: '5517981055257',
  phone: '(17) 98105-5257',
  instagram: { handle: '@laserdream.catanduva', url: 'https://www.instagram.com/laserdream.catanduva/' },
  network: 'https://laserdream.com.br',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Laser Dream, R. Manaus, 865, Centro, Catanduva - SP, 15801-230'),
  mapsEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('R. Manaus, 865, Centro, Catanduva - SP, 15801-230') + '&output=embed',
  // Frase da rede (Instagram/site). Fica como lema, sem preço ao lado.
  slogan: 'Depilação a laser de alta tecnologia com o melhor preço do Brasil.',
  // Avaliação do perfil no Google, vista em 06/12/2026. CONFIRMAR antes de publicar (o número muda).
  rating: { value: '4,8', count: 28 },
  // CONFIRMAR: nome e registro do responsável técnico da unidade. Aparece no rodapé quando preenchido.
  technician: '',
};

export const hours: { day: string; time: string }[] = [
  { day: 'Segunda a sexta', time: '8h às 20h' },
  { day: 'Sábado', time: '8h às 14h' },
  { day: 'Domingo', time: 'fechado' },
];

// Números da rede Laser Dream (não da unidade), como estão no material da rede.
export const network = [
  { value: '2008', label: 'o ano em que a rede começou' },
  { value: '70+', label: 'unidades no Brasil' },
  { value: '5 mi+', label: 'atendimentos feitos pela rede' },
];

export const photos = {
  natal: { src: natalArte, alt: 'Arte de Natal da Laser Dream: árvore, vela dourada e presente sobre fundo de cortina clara' },
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookHref = wa('Olá! Vi o site da Laser Dream Catanduva e gostaria de agendar uma avaliação.');
export const areasHref = (names: string[]) =>
  names.length === 0
    ? bookHref
    : wa(`Olá! Vi o site da Laser Dream Catanduva e gostaria de uma avaliação para depilação a laser em: ${listPt(names.map((n) => n.toLowerCase()))}.`);

export function listPt(items: string[]) {
  if (items.length <= 1) return items.join('');
  return items.slice(0, -1).join(', ') + ' e ' + items[items.length - 1];
}

export type Area = { id: string; name: string; where: string; text: string };

// Áreas que aparecem nos pacotes da unidade (posts do Instagram), de cima para baixo no corpo.
// CONFIRMAR com a unidade a lista completa de áreas (rosto, braços, perna inteira etc.).
export const areas: Area[] = [
  { id: 'axilas', name: 'Axilas', where: 'braço erguido',
    text: 'Área pequena e uma das mais procuradas. A sessão é curta e cabe no intervalo do dia.' },
  { id: 'virilha', name: 'Virilha', where: 'região íntima',
    text: 'A extensão da área (só as laterais ou mais completa) é combinada com a equipe na avaliação.' },
  { id: 'joelhos', name: 'Joelhos', where: 'frente e atrás',
    text: 'Frente e parte de trás do joelho. Pode ser feita sozinha ou junto com a meia perna.' },
  { id: 'meia-perna', name: 'Meia perna', where: 'do joelho ao tornozelo',
    text: 'Do joelho para baixo, incluindo canela e panturrilha.' },
];

// Explicação geral, sem promessa de resultado. Revisar com a equipe da unidade antes de publicar.
export const steps = [
  { n: '01', title: 'Avaliação', text: 'Antes da primeira sessão, a equipe conhece a sua pele e o seu pelo, indica as áreas e explica os cuidados de antes e depois.' },
  { n: '02', title: 'O disparo', text: 'A luz do laser é absorvida pelo pigmento do pelo e chega até o folículo, a raiz de onde ele cresce. Por isso o preparo certo faz diferença.' },
  { n: '03', title: 'Em ciclos', text: 'O pelo cresce em fases, e o laser age na fase de crescimento. As sessões são espaçadas, e o número delas muda de pessoa para pessoa e de área para área.' },
];

// Perguntas frequentes. Respostas gerais e prudentes: revisar com a equipe da unidade antes de publicar.
export const faq = [
  { q: 'Depilação a laser dói?', a: 'A sensação muda de pessoa para pessoa e de área para área. Na avaliação, a equipe explica o que esperar e como a sessão é feita.' },
  { q: 'Quantas sessões vou precisar?', a: 'Depende da área, do tipo de pele e do pelo. A quantidade é indicada na avaliação e acompanhada ao longo do tratamento.' },
  { q: 'Qual o intervalo entre as sessões?', a: 'O pelo cresce em ciclos e o laser age na fase de crescimento, por isso as sessões são espaçadas. O intervalo é definido pela equipe para cada área.' },
  { q: 'Posso usar cera ou pinça durante o tratamento?', a: 'Em geral, não: cera e pinça arrancam a raiz do pelo, que é justamente onde o laser age. As orientações de preparo são passadas na avaliação.' },
  { q: 'Posso tomar sol?', a: 'A exposição ao sol perto das sessões pede cuidado. A equipe orienta sobre protetor solar e prazos antes de começar.' },
  { q: 'Quanto custa?', a: 'O valor depende das áreas e do pacote escolhido. Chame no WhatsApp e a unidade passa as condições do momento.' },
];

// Bloco sazonal (painel de Natal de 02/12/2026). Desligue depois do Natal.
export const natal = {
  enabled: true,
  title: ['Neste Natal,', 'o carinho vem', 'em forma de cuidado.'],
  text: 'Cuidar de quem você gosta também pode ser um presente. Pergunte à unidade de Catanduva sobre as condições de dezembro.',
  href: wa('Olá! Vi o site da Laser Dream Catanduva e gostaria de saber sobre depilação a laser como presente de Natal.'),
};

// Selo de prévia da 03 Agency: desligar quando a unidade comprar o site.
export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: '5517997880060',
};
