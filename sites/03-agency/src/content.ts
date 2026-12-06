// Todo o conteúdo do site da agência fica aqui.
// Campos marcados com "CONFIRMAR" são promessas comerciais: revise se mudar o jeito de vender.

export const agency = {
  name: '03 Agency',
  tagline: 'Sites para clínicas de estética',
  siteUrl: 'https://03agency.com.br', // domínio da agência (comprado em 05/12/2026)
  googleVerification: '', // código da meta google-site-verification (Search Console)
  whatsapp: '5517997880060',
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

// ==========================================================================
// Páginas internas (site com várias páginas, cada uma com o seu SEO)
// ==========================================================================

export const phone = agency.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');

// Texto rico simples: título de bloco, parágrafo, lista ou destaque.
export type Block = { h2: string } | { p: string } | { list: string[] } | { tip: string };
export type QA = { q: string; a: string };

// Linha de título: trechos com em ficam em roxo; dot é o ponto roxo do logo no fim.
export type TitleLine = ({ t: string; em?: boolean } | { dot: true })[];

/* ---------- Serviço: sites para clínicas de estética ---------- */
export const service = {
  title: [[{ t: 'Sites para' }], [{ t: 'clínicas de ' }], [{ t: 'estética', em: true }, { dot: true }]] as TitleLine[],
  lead: 'Um site feito só para clínicas de estética: bonito como o seu atendimento, encontrado no Google e pronto para levar a paciente até o WhatsApp.',
  structure: [
    { title: 'Página inicial com o conceito', text: 'Quem é a clínica, o que ela faz e por que é diferente, em poucos segundos e no celular.' },
    { title: 'Uma página por procedimento', text: 'Cada procedimento explicado: o que é, para quem é indicado, como é feito, perguntas frequentes e o botão para agendar.' },
    { title: 'Equipe com registro', text: 'Nome, foto, formação e registro do conselho de cada profissional, com o responsável técnico em destaque.' },
    { title: 'Perguntas frequentes', text: 'As dúvidas que a paciente manda no direct, respondidas no site. É o que o Google e as IAs mais leem.' },
    { title: 'Contato com WhatsApp e mapa', text: 'Botão de agendamento com a mensagem pronta, endereço no mapa, horários e redes sociais.' },
    { title: 'Blog (opcional)', text: 'Artigos revisados pelos profissionais da clínica, para responder dúvidas e aparecer em mais buscas.' },
  ],
  found: [
    'Páginas pensadas para buscas como "harmonização facial + sua cidade".',
    'Dados da clínica organizados para o Google (tipo de clínica, endereço, horários, profissionais).',
    'Ajuda para configurar o Perfil da Empresa no Google, que é o que aparece no Maps.',
    'O mesmo nome, endereço e telefone no site, no Google e nas redes.',
    'Textos claros que respondem dúvidas reais, do jeito que o ChatGPT e outras IAs citam.',
    'Site rápido no celular, com cadeado de segurança (HTTPS) e liberado para os robôs de busca e de IA.',
  ],
  rules: [
    'Sem fotos de antes e depois.',
    'Sem promessa de resultado.',
    'Sem preço como chamariz.',
    'Sem depoimento de paciente.',
    'Com o nome e o registro de quem atende.',
    'Textos de saúde revisados pelos profissionais da clínica antes de ir ao ar.',
  ],
  receive: [
    'Site no domínio da clínica (ex.: suaclinica.com.br), registrado no nome dela.',
    'Versão de celular pensada primeiro, porque é de lá que a paciente chega.',
    'Agendamento pelo WhatsApp em todas as páginas.',
    'Publicação, cadeado de segurança e envio para o Google.',
    'Ajustes avulsos ou manutenção mensal, se você quiser.',
  ],
  faq: [
    { q: 'O site é feito do zero ou é um modelo pronto?', a: 'Do zero. Cada site nasce da identidade da clínica: cores, fontes e estrutura pensadas para ela. Os estilos da demonstração são só exemplos.' },
    { q: 'Quantas páginas o site tem?', a: 'Depende dos procedimentos e da equipe. O normal é ter a página inicial, uma página por procedimento ou área, equipe, perguntas e contato.' },
    { q: 'Vocês escrevem os textos?', a: 'Sim. A gente escreve a partir do seu Instagram e do que você contar, e os textos de saúde só vão ao ar depois que os profissionais da clínica revisam.' },
    { q: 'O site funciona bem no celular?', a: 'Funciona. O site é desenhado primeiro para o celular, com botões grandes e o WhatsApp sempre à mão.' },
  ] as QA[],
};

/* ---------- Tipos de clínica (uma página para cada) ---------- */
export type Segment = {
  slug: string; label: string; short: string;
  title: TitleLine[]; seoTitle: string; description: string; lead: string;
  pages: string[]; who: string; search: string[]; faq: QA[];
};

export const segments: Segment[] = [
  {
    slug: 'harmonizacao-facial', label: 'Harmonização facial', short: 'Toxina botulínica, preenchimento, bioestimulador e fios.',
    title: [[{ t: 'Site para clínica' }], [{ t: 'de ' }, { t: 'harmonização', em: true }], [{ t: 'facial' }, { dot: true }]],
    seoTitle: 'Site para Clínica de Harmonização Facial | 03 Agency',
    description: 'Site sob medida para clínica de harmonização facial: uma página por procedimento, profissionais com registro, agendamento pelo WhatsApp e SEO local.',
    lead: 'Toxina botulínica, preenchimento, bioestimulador, fios. Cada procedimento com a sua página, explicado do jeito que a paciente pesquisa no Google.',
    pages: ['Toxina botulínica', 'Preenchimento labial', 'Bioestimulador de colágeno', 'Fios de PDO', 'Rinomodelação', 'Skinbooster'],
    who: 'A harmonização é feita por dentistas (CFO), médicos (CFM), biomédicos (CFBM) e outros profissionais habilitados, e cada conselho tem a sua regra de publicidade. O site mostra o nome e o registro de quem atende e segue a regra do conselho do responsável técnico.',
    search: ['harmonização facial em [sua cidade]', 'preenchimento labial perto de mim', 'onde fazer bioestimulador de colágeno', 'quanto tempo dura a toxina botulínica'],
    faq: [
      { q: 'Posso colocar fotos de antes e depois de harmonização no site?', a: 'A gente não usa. As regras de publicidade dos conselhos de saúde restringem esse tipo de imagem e, em vários casos, proíbem. O site mostra o espaço, a equipe e explica cada procedimento, sem prometer resultado.' },
      { q: 'Dá para ter uma página para cada procedimento?', a: 'Dá, e é o que a gente recomenda. Cada página responde às dúvidas daquele procedimento e é uma porta de entrada diferente no Google.' },
      { q: 'O site mostra o preço dos procedimentos?', a: 'Não recomendamos preço como chamariz, que os conselhos costumam vetar. O botão leva para o WhatsApp, onde a clínica conversa com a paciente e agenda a avaliação.' },
    ],
  },
  {
    slug: 'dermatologia-estetica', label: 'Dermatologia estética', short: 'Laser, peelings, manchas, acne e rejuvenescimento.',
    title: [[{ t: 'Site para' }], [{ t: 'dermatologia', em: true }], [{ t: 'estética' }, { dot: true }]],
    seoTitle: 'Site para Dermatologia Estética | 03 Agency',
    description: 'Site para clínica de dermatologia estética: tratamentos explicados com clareza, médicos com CRM e RQE, agendamento pelo WhatsApp e SEO local.',
    lead: 'Laser, peelings, tratamento de manchas e acne, rejuvenescimento. Um site sóbrio e claro, à altura de uma clínica médica.',
    pages: ['Laser e luz pulsada', 'Peeling químico', 'Melasma e manchas', 'Acne e cicatrizes', 'Microagulhamento', 'Rejuvenescimento facial'],
    who: 'Em clínica médica, a publicidade segue as regras do CFM: o site mostra o nome, o CRM e, quando houver, o RQE do médico responsável, e não promete resultado.',
    search: ['dermatologista em [sua cidade]', 'tratamento para melasma', 'laser para manchas no rosto', 'peeling químico: como funciona'],
    faq: [
      { q: 'O site mostra o CRM e o RQE?', a: 'Sim. O nome, o CRM e o RQE (quando houver) do médico responsável aparecem no site, como pedem as regras do CFM para anunciar uma especialidade.' },
      { q: 'Dá para separar dermatologia clínica e estética?', a: 'Dá. O site pode ter uma área para consultas e outra para os tratamentos estéticos, cada uma com as suas páginas.' },
      { q: 'Quem revisa os textos dos tratamentos?', a: 'O médico responsável. A gente escreve, e os textos de saúde só vão ao ar depois da revisão dele.' },
    ],
  },
  {
    slug: 'estetica-corporal', label: 'Estética corporal', short: 'Drenagem, criolipólise, radiofrequência e massagem.',
    title: [[{ t: 'Site para clínica' }], [{ t: 'de estética ' }], [{ t: 'corporal', em: true }, { dot: true }]],
    seoTitle: 'Site para Clínica de Estética Corporal | 03 Agency',
    description: 'Site para clínica de estética corporal: protocolos e tecnologias com página própria, equipe com registro, agendamento pelo WhatsApp e SEO local.',
    lead: 'Drenagem, criolipólise, radiofrequência, massagem modeladora. Cada protocolo explicado, com o botão certo para a paciente agendar.',
    pages: ['Drenagem linfática', 'Criolipólise', 'Radiofrequência', 'Massagem modeladora', 'Tratamento de celulite', 'Pós-operatório'],
    who: 'Na estética corporal atendem esteticistas, fisioterapeutas, biomédicos e enfermeiros. O site mostra quem faz cada atendimento, com a formação e o registro do conselho quando houver.',
    search: ['drenagem linfática em [sua cidade]', 'criolipólise perto de mim', 'massagem pós-operatório', 'radiofrequência corporal: para que serve'],
    faq: [
      { q: 'Dá para mostrar os pacotes de sessões?', a: 'Dá para explicar como funcionam as sessões e o que está incluído. Preço como chamariz a gente evita; o orçamento sai na conversa pelo WhatsApp.' },
      { q: 'Posso ter uma página de pós-operatório?', a: 'Pode. É uma busca muito comum, e a página explica o atendimento e leva direto para o WhatsApp.' },
      { q: 'Cada aparelho pode ter a sua página?', a: 'Pode. Cada tecnologia ganha uma página explicando como funciona e para quem é indicada, sempre sem promessa de resultado.' },
    ],
  },
  {
    slug: 'clinica-integrada', label: 'Clínica integrada', short: 'Várias frentes e profissionais no mesmo site.',
    title: [[{ t: 'Site para clínica' }], [{ t: 'integrada', em: true }, { t: ' de' }], [{ t: 'estética' }, { dot: true }]],
    seoTitle: 'Site para Clínica Integrada de Estética | 03 Agency',
    description: 'Site para clínica com várias frentes (face, corpo, pele, bem-estar): cada área com a sua página, equipe com registros, agendamento e SEO local.',
    lead: 'Quando a clínica tem várias frentes e vários profissionais, o site organiza tudo: a paciente entende o conceito e acha o que procura em dois toques.',
    pages: ['Conceito da clínica', 'Uma página por área', 'Uma página por procedimento', 'Equipe e registros', 'O espaço', 'Contato e mapa'],
    who: 'Com profissionais de áreas diferentes, cada um segue o próprio conselho. O site mostra o responsável técnico da clínica e o registro de cada profissional junto dos procedimentos que ele faz.',
    search: ['clínica de estética em [sua cidade]', 'clínica de estética facial e corporal', 'estética e bem-estar perto de mim', 'clínica de estética com nutricionista'],
    faq: [
      { q: 'Cada profissional pode ter a sua página?', a: 'Pode. A página mostra a formação, o registro e os procedimentos que cada profissional faz, com o botão para agendar.' },
      { q: 'O WhatsApp pode ir para pessoas diferentes?', a: 'Pode. Cada procedimento pode levar para o número certo, ou tudo para a recepção, como a clínica preferir.' },
      { q: 'Com tantos procedimentos, o site não fica confuso?', a: 'Não. As áreas organizam o menu, e cada página é uma porta de entrada no Google para uma busca diferente.' },
    ],
  },
];

/* ---------- Como funciona ---------- */
export const howPage = {
  title: [[{ t: 'Da prévia ao' }], [{ t: 'site ' }, { t: 'no ar', em: true }, { dot: true }]] as TitleLine[],
  lead: 'Primeiro você vê o site da sua clínica pronto. Só depois decide. Sem formulário longo e sem reunião para começar.',
  need: [
    { title: 'Para a prévia', items: ['O nome da clínica', 'O Instagram (é de lá que tiramos o estilo e os procedimentos)'] },
    { title: 'Depois que você aprovar', items: ['Fotos originais da clínica e da equipe', 'A lista de procedimentos', 'Nome e registro de cada profissional', 'Endereço, horários e WhatsApp', 'O domínio (se ainda não tiver, a gente ajuda a registrar)'] },
  ],
  faq: [
    { q: 'Em quanto tempo recebo a prévia?', a: 'No mesmo dia em que você manda o nome e o Instagram da clínica.' },
    { q: 'E se eu não gostar da prévia?', a: 'Você não paga nada. A prévia é grátis e sem compromisso.' },
    { q: 'Quanto tempo leva para o site ficar pronto?', a: 'Depende dos ajustes e de quando chegam as fotos e as informações. O prazo é combinado junto com o orçamento.' },
  ] as QA[],
};

/* ---------- Exemplo ---------- */
export const examplePage = {
  title: [[{ t: 'Um site que a 03' }], [{ t: 'fez para uma ' }, { t: 'clínica', em: true }, { dot: true }]] as TitleLine[],
  lead: 'Uma clínica integrada de estética e bem-estar. Nome, logo e fotos foram trocados para preservar a clínica; o resto é o site de verdade.',
  features: [
    { title: 'Abertura com o conceito', text: 'Três círculos (mente, face e corpo) se encontram e viram o logo. O conceito da clínica aparece antes de qualquer texto.' },
    { title: 'Cores tiradas da marca', text: 'Linho, cobre e tons de madeira, iguais aos do espaço físico da clínica, e não as cores genéricas do Instagram.' },
    { title: 'Serviços por frente', text: 'Cada frente com a sua cor e os seus procedimentos, para a paciente achar o que procura.' },
    { title: 'Galeria do espaço', text: 'Fotos do ambiente que surgem uma a uma na rolagem, mostrando o padrão do atendimento.' },
    { title: 'Contato que agenda', text: 'WhatsApp com a mensagem pronta, mapa e redes sociais no fim de cada página.' },
    { title: 'Pensado para o celular', text: 'A versão de celular foi desenhada junto, com o botão de agendar sempre à mão.' },
  ],
};

/* ---------- Perguntas frequentes (página completa, por assunto) ---------- */
export const faqGroups: { title: string; items: QA[] }[] = [
  {
    title: 'A prévia',
    items: [
      faq[0],
      faq[2],
      { q: 'Em quanto tempo recebo a prévia?', a: 'No mesmo dia em que você manda o nome e o Instagram da clínica.' },
      { q: 'A prévia é um modelo com o meu nome?', a: 'Não. A prévia já é o começo do site da sua clínica, criado a partir da sua marca e dos seus procedimentos. Os estilos da demonstração do nosso site são só exemplos.' },
    ],
  },
  {
    title: 'Preço e manutenção',
    items: [
      faq[1],
      { q: 'O que define o valor do site?', a: 'O número de páginas e de procedimentos, se tem blog, se a gente escreve todos os textos e se a clínica quer manutenção mensal.' },
      faq[7],
    ],
  },
  {
    title: 'Domínio e publicação',
    items: [
      faq[3],
      { q: 'Já tenho um domínio. Dá para usar?', a: 'Dá. A gente aponta o seu domínio para o site novo, sem perder o endereço que as pacientes já conhecem.' },
      { q: 'Quem cuida da hospedagem?', a: 'A gente publica e configura tudo: hospedagem, cadeado de segurança (HTTPS) e envio para o Google.' },
    ],
  },
  {
    title: 'Regras da saúde',
    items: [
      faq[4],
      { q: 'Posso colocar fotos de antes e depois?', a: 'A gente não usa. Os conselhos de saúde restringem esse tipo de imagem e, em vários casos, proíbem. O site mostra o espaço, a equipe e explica os procedimentos.' },
      { q: 'Posso colocar depoimentos de pacientes?', a: 'A gente evita, porque vários conselhos vetam. Avaliações no Perfil da Empresa no Google funcionam melhor e não ficam no site como propaganda.' },
    ],
  },
  {
    title: 'Google e IAs',
    items: [
      faq[5],
      { q: 'Em quanto tempo a clínica aparece no Google?', a: 'O site costuma entrar no Google em alguns dias. Subir nas buscas mais disputadas leva semanas ou meses e depende também do Perfil da Empresa no Google e das avaliações.' },
      { q: 'A clínica pode aparecer no ChatGPT?', a: 'Pode. O site é liberado para os robôs de IA, tem um resumo para eles (llms.txt) e textos que respondem dúvidas reais, que é o que as IAs citam.' },
    ],
  },
  {
    title: 'Atendimento',
    items: [
      faq[6],
      { q: 'Preciso fazer reunião?', a: 'Não. Tudo pode ser resolvido pelo WhatsApp. Se você preferir conversar por chamada, a gente marca.' },
    ],
  },
];

/* ---------- Contato ---------- */
export const contactPage = {
  title: [[{ t: 'Fale com' }], [{ t: 'a ' }, { t: '03', em: true }, { dot: true }]] as TitleLine[],
  lead: 'Mande o nome e o Instagram da sua clínica pelo WhatsApp. No mesmo dia você recebe a prévia do site.',
  send: ['O nome da clínica', 'O Instagram', 'A cidade', 'O que você quer no site (opcional)'],
};
