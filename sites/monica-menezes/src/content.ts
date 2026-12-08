// Conteúdo real da Mônica Menezes Beauty Clinic (Instagram @monicamenezesbeauty, Facebook e material
// reunido pela 03 Agency em 07/12/2026). Nada de preço (ela não publica tabela), nada de antes e depois,
// nada de foto de paciente. Textos marcados com CONFIRMAR: revisar com a Mônica antes de publicar.
import retrato from './assets/monica-retrato.webp';

export const site = {
  name: 'Mônica Menezes Beauty Clinic',
  short: 'Mônica Menezes',
  owner: 'Mônica Menezes',
  // CONFIRMAR: profissão e número de registro no conselho (aparece em "Quem atende" quando preenchido).
  role: 'Especialista no olhar',
  registry: '',
  quote: 'O olhar é o espelho da alma, eu faço o seu brilhar',
  intro:
    'Clínica de estética facial e micropigmentação em São José do Rio Preto. Sobrancelhas, olhos, lábios e pele tratados com técnica, calma e um único objetivo: um resultado natural, que continua sendo você.',
  years: '10',
  clients: '2.000',
  whatsapp: '5517991602001',
  phone: '(17) 99160-2001',
  instagram: { handle: '@monicamenezesbeauty', url: 'https://www.instagram.com/monicamenezesbeauty/' },
  address: {
    street: 'Rua Francisco Ignácio de Carvalho, 191',
    city: 'São José do Rio Preto',
    state: 'SP',
    zip: '15014-090',
  },
  hours: [
    { days: 'Segunda a sexta', time: '8h às 19h' },
    { days: 'Sábado', time: '8h às 17h' },
    { days: 'Domingo', time: 'Fechado' },
  ],
  photo: retrato,
};

export const fullAddress = `${site.address.street}, ${site.address.city} - ${site.address.state}, ${site.address.zip}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Mônica Menezes Beauty Clinic, ${fullAddress}`)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`;

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookHref = wa('Olá, Mônica! Vi o seu site e gostaria de agendar uma avaliação.');
export const serviceHref = (name: string) => wa(`Olá, Mônica! Vi o seu site e gostaria de saber mais sobre ${name}.`);
export const courseHref = wa('Olá, Mônica! Vi o seu site e gostaria de saber sobre os cursos de micropigmentação.');

// Serviços: todos os que ela divulga, agrupados pela área do rosto.
// As descrições explicam o procedimento, sem prometer resultado. CONFIRMAR com a Mônica.
export type Zone = {
  id: string;
  numeral: string;
  title: string;
  lede: string;
  glyph: 'brow' | 'eye' | 'lips' | 'face';
  services: { name: string; text: string }[];
};

export const zones: Zone[] = [
  {
    id: 'sobrancelhas',
    numeral: 'I',
    title: 'Sobrancelhas',
    lede: 'A moldura do olhar. É por onde a Mônica começou e onde está a maior parte do seu trabalho.',
    glyph: 'brow',
    services: [
      { name: 'Nanopigmentação · Nanoblading', text: 'Fios desenhados um a um com agulha bem fina, imitando a direção e a espessura dos pelos naturais.' },
      { name: 'Micropigmentação de sobrancelhas', text: 'Pigmento depositado na pele para preencher falhas e definir o desenho, com acabamento mais suave ou mais marcado.' },
      { name: 'Design de sobrancelhas', text: 'Medição e modelagem dos fios naturais, respeitando o formato do rosto.' },
      { name: 'Brow lamination', text: 'Os fios são alinhados e fixados na direção desejada, deixando a sobrancelha mais cheia e penteada por algumas semanas.' },
      { name: 'Reconstrução de sobrancelhas', text: 'Para falhas, cicatrizes ou sobrancelhas muito finas: um plano que combina técnicas para devolver o desenho.' },
    ],
  },
  {
    id: 'olhos',
    numeral: 'II',
    title: 'Olhos',
    lede: 'Detalhes que abrem o olhar sem maquiagem.',
    glyph: 'eye',
    services: [
      { name: 'Delineado micropigmentado', text: 'Um traço fino rente aos cílios, que dá definição ao olhar no dia a dia.' },
      { name: 'Lash lifting', text: 'Curvatura dos cílios naturais a partir da raiz, sem extensão e sem cola.' },
    ],
  },
  {
    id: 'labios',
    numeral: 'III',
    title: 'Lábios',
    lede: 'Cor e contorno com acabamento delicado.',
    glyph: 'lips',
    services: [
      { name: 'Micropigmentação labial', text: 'Pigmento aplicado nos lábios para uniformizar a cor e redesenhar o contorno, no tom escolhido com você.' },
      { name: 'Preenchimento', text: 'Aplicação para dar volume ou contorno, planejada na avaliação de acordo com a sua anatomia.' },
    ],
  },
  {
    id: 'rosto',
    numeral: 'IV',
    title: 'Rosto e pele',
    lede: 'O olhar fica mais bonito num rosto cuidado.',
    glyph: 'face',
    services: [
      { name: 'Harmonização facial', text: 'Conjunto de procedimentos planejados para equilibrar as proporções do rosto, sempre com indicação individual.' },
      { name: 'Tratamentos faciais', text: 'Cuidados para a pele do rosto, escolhidos de acordo com a necessidade de cada pele.' },
    ],
  },
];

// Como é o atendimento. CONFIRMAR as etapas com a Mônica.
export const steps = [
  { n: '01', title: 'Conversa e avaliação', text: 'Antes de qualquer agulha, a Mônica ouve o que você quer e avalia o rosto, a pele e os fios.' },
  { n: '02', title: 'O desenho', text: 'A sobrancelha é medida e desenhada no seu rosto, a partir das suas proporções. Você vê e aprova antes de começar.' },
  { n: '03', title: 'Fio a fio', text: 'O pigmento e a técnica são escolhidos para a sua pele, e o procedimento é feito com calma.' },
  { n: '04', title: 'Retorno', text: 'Você recebe as orientações de cuidado e volta para avaliar a cicatrização e retocar, quando indicado.' },
];

export const courses = {
  title: 'A Mônica também ensina.',
  text: 'Cursos de micropigmentação para quem quer aprender a técnica com quem a pratica todos os dias, como o curso de Micropigmentação Labial. Turmas, datas e conteúdo pelo WhatsApp.',
};

// Perguntas frequentes. Conteúdo de saúde: CONFIRMAR com a Mônica antes de publicar.
export const faq = [
  {
    q: 'Qual a diferença entre micropigmentação e nanopigmentação?',
    a: 'As duas depositam pigmento na camada superficial da pele. Na nanopigmentação (nanoblading), a agulha é mais fina e desenha fio por fio, imitando os pelos. A micropigmentação pode ter um acabamento mais preenchido. A técnica certa depende da sua pele e do efeito que você procura, e é definida na avaliação.',
  },
  {
    q: 'A micropigmentação é definitiva?',
    a: 'Não. Ela é semipermanente: o pigmento clareia aos poucos, e o tempo varia de pessoa para pessoa, conforme o tipo de pele, os cuidados e a exposição ao sol. A Mônica explica o que esperar no seu caso.',
  },
  {
    q: 'Design, brow lamination ou reconstrução: qual escolher?',
    a: 'O design modela os fios que você já tem. A brow lamination alinha e fixa os fios por algumas semanas. A reconstrução é indicada para falhas ou sobrancelhas muito finas e pode combinar técnicas. Na avaliação a Mônica indica o melhor caminho.',
  },
  {
    q: 'O que é lash lifting?',
    a: 'É uma curvatura dos cílios naturais a partir da raiz. Não usa extensão nem cola, e os cílios ficam mais visíveis sem curvex.',
  },
  {
    q: 'Quanto custa?',
    a: 'Os valores dependem do procedimento e do que for indicado na avaliação. Chame no WhatsApp (17) 99160-2001 para receber as informações.',
  },
  {
    q: 'Onde fica a clínica e qual o horário?',
    a: `Na ${site.address.street}, em São José do Rio Preto (SP). Atendimento de segunda a sexta, das 8h às 19h, e aos sábados, das 8h às 17h, com horário marcado.`,
  },
];

// Modo prévia (fluxo de venda da 03 Agency). Quando a cliente comprar: enabled = false.
export const preview = { enabled: true, agency: '03 Agency', whatsapp: '5517997880060' };
