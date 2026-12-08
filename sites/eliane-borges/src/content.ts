// Todo o conteúdo do site fica aqui. Dados do Instagram @elianeborgesclinica, da capa do
// Facebook e das artes da clínica. "CONFIRMAR" = redação nossa ou dado ainda não informado.
//
// Regras da publicidade da saúde: sem antes e depois, sem promessa de resultado,
// sem preço como chamariz e sem depoimento de paciente.

import elianeEspelho from './assets/eliane-espelho.jpg';
import elianeNevoa from './assets/eliane-espelho-nevoa.jpg';
import elianeMesa from './assets/eliane-mesa.jpg';
import flavia from './assets/flavia-antunes.jpg';
import fachada from './assets/fachada.jpg';

export const site = {
  name: 'Eliane Borges',
  kind: 'Clínica de Estética e Beleza',
  slogan: 'Sinta sua autoestima lá em cima.',
  city: 'São José do Rio Preto',
  state: 'SP',
  neighborhood: 'Jardim Pinheiros',

  // Texto da clínica (material enviado) com redação nossa. CONFIRMAR com a Eliane.
  about:
    'Uma clínica de estética e beleza no Jardim Pinheiros, com estética facial e corporal, unhas e cabelo no mesmo endereço. O atendimento é personalizado, num espaço pensado para você se sentir cuidada do início ao fim.',
  aboutShort: 'Atendimento personalizado, do primeiro olá ao último detalhe.',

  whatsapp: '5517996330262',
  phone: '(17) 99633-0262',
  instagram: { handle: '@elianeborgesclinica', url: 'https://www.instagram.com/elianeborgesclinica' },

  address: {
    street: 'Rua Joaquim Manoel Pires, 661A',
    neighborhood: 'Jardim Pinheiros',
    city: 'São José do Rio Preto',
    state: 'SP',
    // CONFIRMAR: CEP.
    cep: '',
  },
  hours: [{ days: 'Terça a sábado', time: '8h às 18h' }],
  hoursNote: 'Domingo e segunda: fechado.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Eliane Borges Clínica de Estética, Rua Joaquim Manoel Pires 661A, Jardim Pinheiros, São José do Rio Preto - SP'),
  mapsEmbed:
    'https://www.google.com/maps?output=embed&q=' +
    encodeURIComponent('Rua Joaquim Manoel Pires, 661, Jardim Pinheiros, São José do Rio Preto - SP'),

  photos: {
    mirror: elianeEspelho,
    mirrorFog: elianeNevoa,
    eliane: elianeMesa,
    flavia,
    facade: fachada,
  },
};

// Cuidados: lista do material da clínica. Descrições são redação nossa (CONFIRMAR com a Eliane
// e revisar com a profissional responsável antes de publicar). Preços não aparecem no site.
export type Care = {
  key: string;
  word: string;
  title: string;
  text: string;
  items: { name: string; detail?: string }[];
  note?: string;
  who?: string;
};

export const cares: Care[] = [
  {
    key: 'pele',
    word: 'Pele',
    title: 'Pele e rosto',
    text: 'Cuidados para a pele do rosto, indicados depois de entender o seu tipo de pele e a sua rotina.',
    items: [
      { name: 'Limpeza de pele', detail: 'Higienização profunda, extração e hidratação.' },
      { name: 'Microagulhamento facial', detail: 'Feito com indicação, após avaliação da pele.' },
    ],
  },
  {
    key: 'avancada',
    word: 'Avançada',
    title: 'Estética avançada',
    text: 'Procedimentos injetáveis planejados para o seu rosto, sempre depois de uma avaliação individual.',
    items: [
      { name: 'Toxina botulínica', detail: 'Conhecida como botox.' },
      { name: 'Preenchimento', detail: 'Lábios, olheiras e bigode chinês.' },
      { name: 'Bioestimulador de colágeno' },
      { name: 'Aplicação de enzimas' },
    ],
    // CONFIRMAR: nome e registro da profissional que realiza os injetáveis.
    note: 'Realizados por profissional habilitada, com avaliação antes de qualquer procedimento.',
  },
  {
    key: 'corpo',
    word: 'Corpo',
    title: 'Corpo e bem-estar',
    text: 'Um tempo só seu: técnicas manuais para relaxar, aliviar o inchaço e cuidar da pele do corpo.',
    items: [
      { name: 'Drenagem linfática' },
      { name: 'Massagem relaxante' },
      { name: 'Depilação' },
    ],
  },
  {
    key: 'maos',
    word: 'Mãos',
    title: 'Mãos e unhas',
    text: 'Manicure e nail design com acabamento caprichado, para sair com as mãos do jeito que você gosta.',
    items: [{ name: 'Manicure' }, { name: 'Nail design' }],
    who: 'Com Flávia Antunes, nail designer',
  },
  {
    key: 'cabelo',
    word: 'Cabelo',
    title: 'Cabelo',
    // CONFIRMAR: se o cabeleireiro é da clínica ou do salão vizinho (Evandro Lima Coiffeur).
    text: 'Cabeleireiro no mesmo endereço, para cuidar de tudo num dia só.',
    items: [{ name: 'Cabeleireiro' }],
  },
];

// Equipe. Regra da publicidade da saúde: mostrar nome e registro profissional.
// CONFIRMAR: formação e número de registro da Eliane (deixe vazio para não exibir).
export const team = [
  {
    name: 'Eliane Borges',
    role: 'Fundadora e responsável pela clínica',
    registry: '',
    text: 'À frente da clínica, cuida de cada atendimento de perto, para que a sua visita seja leve do começo ao fim.',
    photo: elianeMesa,
    alt: 'Eliane Borges sorrindo, de blazer amarelo-claro, sentada à mesa com flores ao lado',
  },
  {
    name: 'Flávia Antunes',
    role: 'Nail designer',
    registry: '',
    text: 'Responsável pelas mãos: manicure e nail design, com atenção a cada detalhe.',
    photo: flavia,
    alt: 'Flávia Antunes, nail designer da clínica, de blazer preto',
  },
];

// Perguntas frequentes (também viram dados estruturados FAQPage no index.html).
// Revisar com a clínica antes de publicar.
export const faq = [
  {
    q: 'Onde fica a clínica Eliane Borges em Rio Preto?',
    a: 'Na Rua Joaquim Manoel Pires, 661A, no Jardim Pinheiros, em São José do Rio Preto (SP). É o prédio rosa com a placa Eliane Borges · Clínica de Estética e Beleza.',
  },
  {
    q: 'Qual é o horário de atendimento?',
    a: 'De terça a sábado, das 8h às 18h. Os horários são agendados pelo WhatsApp.',
  },
  {
    q: 'Como faço para agendar?',
    a: 'Pelo WhatsApp (17) 99633-0262. Conte qual cuidado você procura e a equipe responde com os horários disponíveis.',
  },
  {
    q: 'Preciso de avaliação antes de botox, preenchimento ou bioestimulador?',
    a: 'Sim. Os procedimentos injetáveis só são indicados depois de uma avaliação individual, em que a profissional entende o que você busca e explica o que faz sentido para o seu caso.',
  },
  {
    q: 'Quais procedimentos a clínica faz?',
    a: 'Limpeza de pele, microagulhamento facial, toxina botulínica, preenchimento (lábios, olheiras e bigode chinês), bioestimulador de colágeno, aplicação de enzimas, drenagem linfática, massagem relaxante, depilação, manicure, nail design e cabeleireiro.',
  },
  {
    q: 'Quanto custam os procedimentos?',
    a: 'Os valores dependem do procedimento e, nos injetáveis, da avaliação. Chame no WhatsApp para saber valores e condições de pagamento.',
  },
];

// Modo prévia de proposta: mostra um selo com o contato da agência.
// Quando a cliente comprar, mude enabled para false e tire a meta "robots" do index.html.
export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: '5511932114092',
};

const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const contact = {
  href: wa('Olá! Vi o site da clínica Eliane Borges e gostaria de agendar um horário.'),
  label: 'Agendar pelo WhatsApp',
};

export const contactAbout = (what: string) =>
  wa(`Olá! Vi o site da clínica Eliane Borges e gostaria de saber mais sobre ${what}.`);
