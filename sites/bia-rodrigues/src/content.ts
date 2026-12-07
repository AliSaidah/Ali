// Conteúdo real da Clínica Estética BR (Beatriz Rodrigues), tirado do Instagram e do PDF de
// informações (07/12/2026). Itens marcados CONFIRMAR precisam de checagem com a cliente.
// Regra do nicho: sem antes e depois, sem promessa de resultado, sem preço e sem depoimento.
import retratoReal from './fotos/beatriz-retrato.webp';
import clinicaReal from './fotos/beatriz-clinica.webp';
import veraoReal from './fotos/projeto-verao.webp';

// Build de demonstração (npm run build:demo): nome, contatos e fotos fictícios, para o link público.
export const DEMO = import.meta.env.MODE === 'demo';

const real = {
  name: 'Clínica Estética BR',
  owner: 'Beatriz Rodrigues',
  nick: 'Bia',
  role: 'Esteticista',
  registry: '', // CONFIRMAR: registro profissional, se houver, para mostrar no site
  city: 'São José do Rio Preto',
  uf: 'SP',
  street: 'R. Gilberto Lopes da Silva, 2045',
  whatsapp: '5517991372218',
  phone: '(17) 99137-2218',
  instagram: [
    { handle: '@esteticistabiarodrigues', url: 'https://instagram.com/esteticistabiarodrigues' },
    { handle: '@clinicaesteticabr', url: 'https://instagram.com/clinicaesteticabr' },
  ],
};

const demo: typeof real = {
  name: 'Clínica Estética Aurora',
  owner: 'Helena Duarte',
  nick: 'Helena',
  role: 'Esteticista',
  registry: '',
  city: 'Cidade Exemplo',
  uf: 'SP',
  street: 'Rua das Flores, 100',
  whatsapp: '',
  phone: '(00) 00000-0000',
  instagram: [
    { handle: '@clinicaaurora', url: '#' },
    { handle: '@helenaduarte.estetica', url: '#' },
  ],
};

export const site = DEMO ? demo : real;
export const B = DEMO ? 'Aurora' : 'BR'; // sufixo dos protocolos próprios

export const photos = {
  // No modo demo as fotos são trocadas por painéis abstratos (sem pessoa real).
  portrait: DEMO ? '' : retratoReal,
  clinic: DEMO ? '' : clinicaReal,
  summer: DEMO ? '' : veraoReal,
};

export const hours = [
  { days: 'Segunda a sexta', time: '8h às 18h' },
  { days: 'Sábado', time: '8h às 12h' }, // CONFIRMAR: outro cadastro diz até 18h
];

export const quote = 'Cada corpo tem sua história, seus detalhes e sua beleza.';

export const wa = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : '#contato';
export const bookHref = wa(`Olá, ${site.nick}! Vi o site da ${site.name} e quero agendar uma avaliação.`);
export const askHref = (what: string) => wa(`Olá, ${site.nick}! Vi o site da ${site.name} e quero saber mais sobre ${what}.`);

export const address = `${site.street}, ${site.city} — ${site.uf}`;
export const mapsHref = DEMO ? '#contato' : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.street}, ${site.city}, ${site.uf}`)}`;
export const mapsEmbed = DEMO ? '' : `https://www.google.com/maps?q=${encodeURIComponent(`${site.street}, ${site.city}, ${site.uf}`)}&output=embed`;

// Projeto BR 2.1: etapas na ordem em que a clínica descreve.
export const projectSteps = [
  { name: 'Avaliação', text: 'Conversa e análise do seu corpo antes de qualquer protocolo.' },
  { name: 'Esfoliação', text: 'Preparo da pele para as etapas seguintes.' },
  { name: 'Thermal detox wrap', text: 'Envoltório térmico aplicado no corpo.' },
  { name: `Controle Corporal ${B}`, text: 'Técnica própria da clínica.' },
  { name: 'Crioterapia no abdômen', text: 'Aplicação de frio na região do abdômen.' },
];

export const contourAims = ['cintura mais definida', 'menos retenção', 'menos flacidez'];

export const concerns = ['Celulite', 'Flacidez', 'Gordura localizada', 'Retenção e inchaço'];

export const treatments = [
  { name: 'Criolipólise', text: 'Resfriamento controlado para gordura localizada.', tag: 'Equipamento novo' },
  { name: 'Crio Dinâmica · Polarys', text: 'Crioterapia dinâmica feita com o equipamento Polarys.' },
  { name: 'Peeling enzimático', text: 'Renovação suave da pele com enzimas.' },
  { name: 'Protocolos corporais', text: 'Para celulite, flacidez, gordura localizada e retenção ou inchaço, montados a partir da sua avaliação.' },
  { name: `Projeto Verão · Summer ${B}`, text: 'O protocolo da temporada, para chegar ao verão com leveza.', anchor: '#verao' },
  { name: 'Pós-operatório e tapping', text: 'Acompanhamento no pós-operatório e aplicação de tapping.' },
];

// Legendas reais das capas do Projeto Verão.
export const summerLines = [
  { a: 'O verão pede leveza.', b: 'Até no caimento da roupa.' },
  { a: 'A saia, o short, o biquíni.', b: 'Neste verão, sem pensar duas vezes.' },
];

// Perguntas frequentes (revisar com a Beatriz antes de publicar).
export const faq = [
  { q: 'Como começa o atendimento?', a: `Sempre com uma avaliação personalizada. É nela que a ${site.nick} entende o seu corpo e o que você quer cuidar, e indica o protocolo.` },
  { q: `O que é o Projeto ${B} 2.1?`, a: `Um protocolo próprio da clínica, feito em etapas: avaliação, esfoliação, thermal detox wrap, Controle Corporal ${B} e crioterapia no abdômen.` },
  { q: `O que é o Contorno Corporal ${B}?`, a: `É o protocolo de contorno corporal criado pela ${site.owner}, para quem busca cintura mais definida, menos retenção e menos flacidez. A indicação depende da avaliação, e cada corpo responde de um jeito.` },
  { q: 'A clínica faz criolipólise?', a: 'Sim. A clínica tem equipamento novo de criolipólise e também faz Crio Dinâmica com o Polarys.' },
  { q: 'Vocês atendem pós-operatório?', a: 'Sim, com acompanhamento no pós-operatório e aplicação de tapping.' },
  { q: 'Quanto custa?', a: 'O valor depende do protocolo indicado na avaliação. Chame no WhatsApp para agendar e tirar dúvidas.' },
  { q: 'Onde fica a clínica e qual o horário?', a: `${address}. ${hours.map((h) => `${h.days}, ${h.time}`).join('; ')}.` },
];

export const preview = { enabled: true, agency: '03 Agency', whatsapp: DEMO ? '' : '5511932114092' };
