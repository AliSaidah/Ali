// Conteúdo real da Dra. Nayara Camargo (Instagram @dra.nayaracamargoo), reunido no PDF da 03 Agency em 07/12/2026.
// Nada aqui é inventado: frases entre aspas são dela. Itens marcados CONFIRMAR precisam de resposta da clínica.
// Publicidade da saúde: sem preço, sem antes e depois, sem promessa de resultado e sem depoimento de paciente.

import retrato from './assets/nayara-retrato.jpg';
import branco from './assets/nayara-branco.jpg';
import blazer from './assets/nayara-blazer.jpg';

export const site = {
  clinic: 'Clínica Elegância',
  clinicFull: 'Clínica Elegância Estética Avançada',
  doctor: 'Dra. Nayara Camargo',
  firstName: 'Nayara',
  lastName: 'Camargo',
  role: 'Biomédica esteta',
  // CONFIRMAR: número do registro no CRBM (conselho dos biomédicos). Aparece no site quando preenchido.
  registry: '',
  registryLabel: 'CRBM',
  city: 'São José do Rio Preto',
  cityShort: 'Rio Preto',
  state: 'SP',
  address: 'R. Silva Jardim, 3906',
  addressFull: 'R. Silva Jardim, 3906 · São José do Rio Preto, SP',
  hours: 'Segunda a sexta, 9h às 19h',
  hoursNote: 'Sábado: consulte', // CONFIRMAR sábado
  whatsapp: '5517992129678',
  phone: '(17) 99212-9678',
  instagram: { handle: '@dra.nayaracamargoo', url: 'https://www.instagram.com/dra.nayaracamargoo/' },
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('R. Silva Jardim, 3906, São José do Rio Preto - SP'),
  mapsEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('R. Silva Jardim, 3906, São José do Rio Preto - SP') + '&output=embed',
  question: 'Mulher, quando foi a última vez que você se escolheu?',
  motto: 'Realço sua beleza sem mudar sua identidade.',
};

export const photos = {
  hero: { src: retrato, alt: 'Dra. Nayara Camargo de terno branco, sorrindo, diante de ripas de madeira' },
  feature: { src: branco, alt: 'Dra. Nayara Camargo de branco, com a mão na cintura, diante de uma parede listrada em tons de bege' },
  about: { src: blazer, alt: 'Dra. Nayara Camargo de blazer preto, sorrindo, em um evento' },
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookHref = wa('Olá, Dra. Nayara! Vi o site da Clínica Elegância e gostaria de agendar uma avaliação.');
export const serviceHref = (name: string) =>
  wa(`Olá, Dra. Nayara! Vi o site da Clínica Elegância e gostaria de saber mais sobre ${name.toLowerCase()}.`);

export type Service = { name: string; nick?: string; text: string };

// Descrições curtas e informativas, sem promessa de resultado. Revisar com a Dra. Nayara antes de publicar.
export const services: { area: string; note: string; items: Service[] }[] = [
  {
    area: 'Face',
    note: 'Traços realçados, identidade preservada.',
    items: [
      { name: 'Harmonização facial', text: 'Um plano para equilibrar as proporções do rosto, pensado a partir dos seus traços e feito em etapas.' },
      { name: 'Preenchimento labial', nick: '“Poder Elegante”', text: 'Contorno e hidratação dos lábios com ácido hialurônico, na medida do seu rosto.' },
      { name: 'Rejuvenescimento facial', nick: 'associado e gradual', text: 'Técnicas combinadas e aplicadas aos poucos, para tratar os sinais do tempo com naturalidade.' },
      { name: 'Tratamento de flacidez facial', nick: 'inclusive pós-emagrecimento', text: 'Cuidado com a perda de sustentação da pele, comum com a idade e depois de um emagrecimento.' },
      { name: 'Botox e bioestimulador de colágeno', text: 'Toxina botulínica para as linhas de expressão e bioestimuladores que estimulam a produção de colágeno.' },
    ],
  },
  {
    area: 'Corpo',
    note: 'O mesmo critério, do rosto ao corpo.',
    items: [
      { name: 'Harmonização corporal', text: 'Procedimentos para o contorno e a qualidade da pele do corpo, indicados depois de uma avaliação.' },
      // CONFIRMAR: o que é feito no Detox Elegante.
      { name: 'Detox Elegante', nick: 'a cada 15 dias', text: 'Protocolo próprio da clínica, com sessões a cada 15 dias. Pergunte como funciona.' },
    ],
  },
];

export const method = {
  name: 'Método Elegante',
  title: 'Naturalidade com precisão.',
  lead: 'Resultados naturais e elegantes, construídos aos poucos. É assim que a Dra. Nayara trabalha, do primeiro encontro ao acompanhamento.',
  steps: [
    { word: 'Escuta', text: 'Tudo começa por uma avaliação: o que incomoda você, o que você quer manter e o que faz sentido para o seu rosto.' },
    { word: 'Precisão', text: 'Cada indicação tem um porquê: o que fazer, onde e em que quantidade, com técnica e critério.' },
    { word: 'Aos poucos', text: 'O cuidado acontece em etapas, com intervalo e acompanhamento, respeitando o tempo da sua pele.' },
  ],
};

export const feature = {
  question: 'Você emagreceu e parece que envelheceu?',
  text: 'Depois de um emagrecimento, é comum o rosto perder volume e sustentação. O tratamento de flacidez facial começa por uma avaliação para entender o que mudou e o que pode ser feito, com calma e em etapas.',
  cta: 'Conversar sobre flacidez',
};

export const about = {
  kicker: 'Quem atende',
  // Do material da clínica: começou aos 15 anos e abriu a própria clínica. CONFIRMAR o texto com ela.
  story: [
    'A Dra. Nayara Camargo é biomédica esteta e começou na estética aos 15 anos.',
    'Hoje atende na própria clínica, a Elegância, em São José do Rio Preto, onde criou o Método Elegante: harmonização facial e corporal com foco em resultados naturais.',
  ],
};

// Perguntas frequentes: respostas gerais. Revisar com a Dra. Nayara antes de publicar.
export const faq = [
  {
    q: 'Vou ficar com o rosto artificial?',
    a: 'O Método Elegante parte do contrário: realçar o que já é seu, sem mudar sua identidade. Por isso o plano é individual e feito aos poucos.',
  },
  {
    q: 'Preciso passar por uma avaliação antes?',
    a: 'Sim. Todo procedimento começa por uma avaliação com a Dra. Nayara, que indica o que faz sentido para você, e o que não faz.',
  },
  {
    q: 'Quem faz os procedimentos?',
    a: 'A própria Dra. Nayara Camargo, biomédica esteta, que acompanha você em todas as etapas.',
  },
  {
    q: 'Quanto custa?',
    a: 'O valor depende do plano definido na avaliação. Chame no WhatsApp para agendar e tirar suas dúvidas.',
  },
  {
    q: 'Onde fica a clínica e qual o horário?',
    a: 'Na R. Silva Jardim, 3906, em São José do Rio Preto (SP). O atendimento é de segunda a sexta, das 9h às 19h, com hora marcada.',
  },
];

// Modo prévia (proposta da 03 Agency). Quando a clínica comprar: enabled = false e tirar a meta robots do index.html.
export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: '5517997880060',
};
