// Conteúdo real da Marília Alvino (Instagram @mari.alvino), reunido no PDF da 03 Agency em 08/12/2026.
// Nada aqui é inventado: a frase da bio é dela. Itens marcados CONFIRMAR precisam de resposta da clínica.
// Publicidade da saúde: sem preço, sem antes e depois, sem promessa de resultado e sem depoimento de paciente.

import retrato from './assets/marilia-retrato.jpg';

export const site = {
  name: 'Marília Alvino',
  firstName: 'Marília',
  lastName: 'Alvino',
  area: 'Estética Regenerativa',
  // CONFIRMAR: profissão, conselho e número do registro. Aparecem no site quando preenchidos.
  role: '',
  registry: '',
  city: 'São José do Rio Preto',
  cityShort: 'Rio Preto',
  state: 'SP',
  // CONFIRMAR endereço e horário: vieram do cadastro no Google (busca de 08/12/2026), não da bio.
  address: 'R. José Augusto Caobianco, 274',
  addressFull: 'R. José Augusto Caobianco, 274 · São José do Rio Preto, SP',
  whatsapp: '5517997585065',
  phone: '(17) 99758-5065',
  instagram: { handle: '@mari.alvino', url: 'https://www.instagram.com/mari.alvino/' },
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('R. José Augusto Caobianco, 274, São José do Rio Preto - SP'),
  mapsEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('R. José Augusto Caobianco, 274, São José do Rio Preto - SP') + '&output=embed',
  bio: 'Nova era da Estética Regenerativa & Rejuvenescimento',
};

// Horário por dia da semana (0 = domingo). Usado na tabela e no aviso "aberto agora".
export const hours: { day: string; short: string; open?: [number, number]; close?: [number, number] }[] = [
  { day: 'Domingo', short: 'Dom' },
  { day: 'Segunda', short: 'Seg', open: [9, 0], close: [19, 0] },
  { day: 'Terça', short: 'Ter', open: [9, 0], close: [19, 0] },
  { day: 'Quarta', short: 'Qua', open: [9, 0], close: [19, 0] },
  { day: 'Quinta', short: 'Qui', open: [9, 0], close: [19, 0] },
  { day: 'Sexta', short: 'Sex', open: [9, 0], close: [19, 0] },
  { day: 'Sábado', short: 'Sáb', open: [9, 0], close: [13, 30] },
];

export const photos = {
  portrait: { src: retrato, alt: 'Marília Alvino de camisa branca e gravata preta, diante de uma parede clara' },
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookHref = wa('Olá, Marília! Vi o seu site e gostaria de agendar uma avaliação.');
export const serviceHref = (name: string) =>
  wa(`Olá, Marília! Vi o seu site e gostaria de saber mais sobre ${name.toLowerCase()}.`);

export type Service = { n: string; name: string; latin: string; text: string; seed: number; star?: boolean };

// Descrições curtas e informativas, sem promessa de resultado. Revisar com a Marília antes de publicar.
// `latin` é a legenda da "lâmina" (o que é, em poucas palavras); `seed` muda o desenho das células na lente.
export const services: Service[] = [
  { n: '01', name: 'Cicatriz de acne', latin: 'especialidade', star: true, seed: 7,
    text: 'O foco da Marília. Cada cicatriz tem formato e profundidade próprios, por isso o plano é individual e feito em etapas.' },
  { n: '02', name: 'Bioestimulador', latin: 'colágeno', seed: 3,
    text: 'Substâncias que estimulam a pele a produzir o próprio colágeno, ligadas à firmeza e à qualidade da pele com o tempo.' },
  { n: '03', name: 'Botox', latin: 'toxina botulínica', seed: 11,
    text: 'Aplicação de toxina botulínica para suavizar as linhas de expressão, com dose e pontos definidos na avaliação.' },
  { n: '04', name: 'Preenchimento HOF', latin: 'ácido hialurônico', seed: 5,
    text: 'Preenchimento com ácido hialurônico dentro da harmonização orofacial, para volume e contorno na medida do rosto.' },
  { n: '05', name: 'Microfocado', latin: 'lifting sem agulha', seed: 13,
    text: 'Ultrassom microfocado: tecnologia que atua nas camadas profundas da pele, sem agulha e sem corte.' },
  { n: '06', name: 'Limpeza de pele', latin: 'rotina', seed: 2,
    text: 'Limpeza profunda feita na clínica, o cuidado de base para manter a pele saudável entre os tratamentos.' },
];

export const manifesto = {
  kicker: 'O que é estética regenerativa',
  lead: 'Em vez de só disfarçar, estimular. A estética regenerativa trabalha com a capacidade da própria pele de se renovar: colágeno, textura e firmeza construídos de dentro para fora, no tempo da pele.',
};

export const specialty = {
  kicker: 'Especialidade',
  title: ['Cicatriz', 'de acne'],
  lines: [
    'Cada pele tem o seu relevo.',
  ],
  text: [
    'A cicatriz de acne é a especialidade da Marília. Nenhuma é igual à outra: muda o formato, a profundidade e a região do rosto.',
    'Por isso o cuidado começa pela leitura da pele, numa avaliação sem pressa, e segue um plano em etapas, com intervalo e acompanhamento.',
  ],
  steps: [
    { k: 'Leitura', v: 'Avaliação da pele e do tipo de cicatriz.' },
    { k: 'Plano', v: 'Técnicas e etapas definidas para você.' },
    { k: 'Tempo', v: 'Sessões com intervalo e acompanhamento.' },
  ],
  cta: 'Conversar sobre cicatriz de acne',
};

export const about = {
  kicker: 'Quem atende',
  // CONFIRMAR o texto com ela: só o que está no Instagram (especialidade, cidade, frase da bio).
  text: [
    'Marília Alvino atende em São José do Rio Preto, com foco em estética regenerativa e rejuvenescimento.',
    'É especialista em cicatriz de acne e trabalha com bioestimulador, botox, preenchimento, microfocado e limpeza de pele.',
  ],
};

// Perguntas frequentes: respostas gerais. Revisar com a Marília antes de publicar.
export const faq = [
  {
    q: 'O que é estética regenerativa?',
    a: 'É a linha de cuidados que estimula a própria pele a se renovar, como os bioestimuladores de colágeno, em vez de apenas preencher ou disfarçar. A indicação é sempre feita na avaliação.',
  },
  {
    q: 'Cicatriz de acne tem tratamento?',
    a: 'Existem várias técnicas, e a escolha depende do tipo, da profundidade e da região da cicatriz. Na avaliação, a Marília explica o que faz sentido para a sua pele e como seria o plano em etapas.',
  },
  {
    q: 'O microfocado usa agulha?',
    a: 'Não. O ultrassom microfocado é uma tecnologia sem agulha e sem corte, por isso é conhecido como lifting sem agulha.',
  },
  {
    q: 'Preciso de avaliação antes?',
    a: 'Sim. Todo procedimento começa por uma avaliação, que define o que fazer, em que ordem e com que intervalo.',
  },
  {
    q: 'Quanto custa?',
    a: 'O valor depende do plano definido na avaliação. Chame no WhatsApp para agendar e tirar suas dúvidas.',
  },
];

// Modo prévia (proposta da 03 Agency). Quando a clínica comprar: enabled = false e tirar a meta robots do index.html.
export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: '5517997880060',
};
