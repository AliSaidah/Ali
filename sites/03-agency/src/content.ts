// Todo o conteúdo do site da agência fica aqui.
// Campos marcados com "CONFIRMAR" são promessas comerciais: revise se mudar o jeito de vender.

export const agency = {
  name: '03 Agency',
  tagline: 'Sites para clínicas de estética',
  siteUrl: 'https://03-agency.pages.dev', // troque pelo domínio quando estiver no ar
  googleVerification: '', // código da meta google-site-verification (Search Console)
  whatsapp: '5511932114092',
  city: 'São José do Rio Preto',
  cityShort: 'Rio Preto',
  state: 'SP',
  // Localização para Google e IAs (rodapé, perguntas, JSON-LD e llms.txt).
  location: 'Base em São José do Rio Preto (SP). Atendemos clínicas em todo o Brasil.',
  year: 2026,
};

export const wa = (text: string) => `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(text)}`;

export const contact = {
  href: wa('Olá! Vim pelo site da 03 Agency e quero uma prévia do site da minha clínica.'),
};

export const hero = {
  kicker: agency.tagline,
  // Trechos com em: true ficam em roxo; dot: true é o ponto roxo do logo.
  title: [
    [{ t: 'O site que a' }],
    [{ t: 'sua clínica ' }],
    [{ t: 'merece', em: true }, { dot: true }],
  ] as ({ t: string; em?: boolean } | { dot: true })[][],
  // CONFIRMAR: prévia no mesmo dia e "só paga se aprovar" são as promessas comerciais atuais.
  lead: 'Premium, encontrado no Google e com agendamento pelo WhatsApp. Atendemos clínicas em todo o Brasil, com base em Rio Preto (SP). Peça agora e receba a prévia do site da sua clínica no mesmo dia.',
  promises: ['Prévia no mesmo dia', 'Você só paga se aprovar', 'Dentro das regras da saúde'],
  status: 'Aceitando novos projetos',
};

// A dor da dona da clínica (seção "Sua clínica ainda depende só do Instagram?").
export const pains = [
  { title: 'Ela procura no Google e acha a concorrente', text: 'A paciente pesquisa "harmonização facial" na sua cidade e quem aparece é outra clínica.' },
  { title: 'O link da bio é igual ao de todo mundo', text: 'Uma lista de botões genérica não mostra o padrão do seu atendimento.' },
  { title: 'Os procedimentos se perdem no feed', text: 'Sem uma página para cada procedimento, a paciente não acha o que procura e desiste.' },
  { title: 'O atendimento é premium. A internet, não.', text: 'Quem chega pela primeira vez julga a clínica pelo que vê no celular.' },
];

// Garantia (faixa roxa).
// Exemplo real: site que a 03 fez para uma clínica, com nome, logo e fotos trocados.
export const example = {
  title: 'Um site que a 03 fez para uma clínica',
  note: 'Nome, logo e fotos foram trocados para preservar a clínica. O resto é o site de verdade: estrutura, textos, animações e versão de celular.',
};

export const offer = {
  title: 'Prévia grátis no mesmo dia.',
  sub: 'Você só paga se aprovar.',
  text: 'Mande o nome e o Instagram da sua clínica. No mesmo dia, você recebe o link do seu site para ver no celular. Gostou, a gente fecha o orçamento. Não gostou, não paga nada.',
};

// Estilos conceito da demonstração (todos de clínica). Cada site real é criado do zero pela 03.
export const skins = [
  {
    id: 'noir', label: 'Noir', segment: 'Estética avançada',
    kicker: 'Harmonização · Skincare', line: 'Beleza com assinatura.', cta: 'Agendar avaliação',
  },
  {
    id: 'linho', label: 'Linho', segment: 'Clínica integrada',
    kicker: 'Estética e bem-estar', line: 'Cuidado que começa na escuta.', cta: 'Agendar consulta',
  },
  {
    id: 'rose', label: 'Rosé', segment: 'Estética facial e corporal',
    kicker: 'Facial · Corporal · Laser', line: 'Sua pele, no seu tempo.', cta: 'Quero agendar',
  },
] as const;

// "Como funciona" dentro da demonstração: a telinha muda em cada passo.
export const demoSteps = [
  { title: 'Você pede a prévia', text: 'Com o nome da sua clínica. A gente cria o site e manda o link.' },
  { title: 'A gente faz os ajustes', text: 'Você aponta o que quer mudar: fotos, procedimentos, horários.' },
  { title: 'Seu site está no ar', text: 'No seu domínio, pronto para o Google e para as IAs.' },
];

export type SkinId = (typeof skins)[number]['id'];

export const steps = [
  {
    title: 'Você vê a prévia',
    text: 'A 03 estuda a sua clínica, a sua marca e os seus procedimentos, e cria o seu site de verdade, do zero, com o seu nome e o seu conteúdo. Você recebe um link para abrir no celular.',
  },
  {
    title: 'Aprova e ajusta',
    text: 'Gostou? Você aprova e conta o que quer mudar: textos, fotos, procedimentos, equipe, contatos. A gente ajusta até o site ficar com a cara da sua clínica.',
  },
  {
    title: 'No ar',
    text: 'Publicamos no seu domínio, com agendamento pelo WhatsApp, mapa e redes sociais conectados, pronto para o Google. O site é seu.',
  },
];

export const included = [
  { title: 'Design sob medida', text: 'Nada de template. Cada site nasce do zero, a partir da identidade da sua clínica.' },
  { title: 'Uma página por procedimento', text: 'Harmonização, skincare, corporal: cada um com a sua página, perguntas e chamada para agendar.' },
  { title: 'Agendamento pelo WhatsApp', text: 'A paciente toca no botão e a conversa já começa com o procedimento certo.' },
  { title: 'Equipe e registros à vista', text: 'Profissionais com nome, foto e registro do conselho, o que passa confiança.' },
  { title: 'Dentro das regras da saúde', text: 'Sem antes e depois e sem promessa de resultado, como pedem os conselhos profissionais.' },
  { title: 'Feito para o Google e para as IAs', text: 'SEO local, dados da clínica organizados e textos que respondem às dúvidas das pacientes.' },
];

export const faq = [
  {
    q: 'Preciso pagar pela prévia?',
    // CONFIRMAR
    a: 'Não. A prévia é grátis e sem compromisso: você recebe no mesmo dia e só paga se aprovar o site.',
  },
  {
    q: 'Quanto custa um site?',
    a: 'Depende do número de páginas e procedimentos. Peça seu orçamento pelo WhatsApp: mande o Instagram da clínica e a gente responde com uma proposta sob medida.',
  },
  {
    q: 'Do que vocês precisam para começar?',
    a: 'Só do nome e do Instagram da sua clínica. Textos, fotos e procedimentos a gente organiza com você.',
  },
  {
    q: 'O domínio fica no meu nome?',
    a: 'Sim. O endereço do site (por exemplo, suaclinica.com.br) é registrado em nome da sua clínica.',
  },
  {
    q: 'O site respeita as regras dos conselhos de saúde?',
    a: 'Sim. Nada de fotos de antes e depois nem promessa de resultado, e com o nome e o registro dos profissionais, como pedem os conselhos da área da saúde.',
  },
  {
    q: 'A minha clínica vai aparecer no Google?',
    a: 'O site já sai preparado para o Google e para as respostas de IA: uma página por procedimento, os dados da clínica organizados e o endereço no mapa. Também ajudamos a configurar o Perfil da Empresa no Google.',
  },
  {
    q: 'Vocês atendem clínicas de outras cidades?',
    a: 'Sim. A 03 tem base em São José do Rio Preto (SP) e atende clínicas de estética em todo o Brasil. Tudo é feito à distância, pelo WhatsApp: prévia, ajustes e publicação.',
  },
  {
    q: 'E se eu quiser mudar algo depois?',
    a: 'Você pode pedir ajustes avulsos ou contratar a manutenção mensal, que cuida das atualizações para você.',
  },
];
