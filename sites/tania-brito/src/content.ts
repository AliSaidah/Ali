// Conteúdo da prévia. Textos tirados do Instagram da clínica (@taniabritodra) e do PDF de 06/12/2026.
// Sem preços, sem antes e depois, sem depoimentos, sem promessa de resultado.
// Textos de saúde (serviços e perguntas) precisam ser revisados pela Tânia antes de publicar.
import { business, wa } from './business';
import { photos } from './photos';
import { monogram as monoTb } from './lib/mono-tb';
import { monogram as monoHd } from './lib/mono-hd';

export { business, wa, photos };
export const monogram = business.monogramLetters === 'tb' ? monoTb : monoHd;

const first = business.name.split(' ')[0];

// Modo prévia (proposta da 03 Agency). Desligue quando a clínica comprar.
export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: import.meta.env.MODE === 'demo' ? '' : '5511932114092',
};

export const bookHref = wa(`Olá, ${first}! Vi o site e gostaria de agendar uma avaliação.`);
export const bookFor = (what: string) => wa(`Olá, ${first}! Vi o site e gostaria de agendar: ${what}.`);

export const hero = {
  eyebrow: `${business.category} · ${business.city}`,
  title: ['Beleza', 'que cuida.'],
  script: business.nickname,
  lead: `Mais de 25 anos de experiência em estética e cosmetologia, no Brasil e fora dele. Métodos próprios e um atendimento pensado para você, com foco na naturalidade.`,
  mirrorCaption: 'A sala de atendimento, preparada para o seu Day Spa.',
};

export const about = {
  kicker: 'Quem atende',
  dropText: `Há mais de 25 anos, ${business.name} trabalha com estética e cosmetologia, com experiência nacional e internacional. Ao longo do caminho, criou métodos exclusivos de harmonização facial e corporal e um jeito próprio de atender: personalizado, sem pressa e com foco na naturalidade.`,
  place: `A clínica fica no ${business.neighborhood}, em ${business.city}, e reúne estética facial, corporal e momentos de spa no mesmo lugar.`,
  facts: [
    { big: '25+', small: 'anos em estética e cosmetologia' },
    { big: 'Nacional', small: 'e internacional' },
    { big: 'Métodos', small: 'exclusivos de harmonização' },
  ],
  quotes: ['Transformando vidas e autoestima.', 'Beleza que cuida, que respeita e que valoriza você de verdade.'],
};

export type Ritual = {
  name: string;
  area: 'Facial' | 'Corporal' | 'Spa' | 'Facial e corporal';
  text: string;
  book: string; // texto da mensagem do WhatsApp
  photo?: string;
  anchor?: string;
};

export const rituals: Ritual[] = [
  { name: `Drenagem linfática`, area: 'Corporal', text: `Feita com o Método ${business.name}, desenvolvido por ${first} ao longo da carreira. A frequência é indicada na avaliação.`, book: `Drenagem linfática (Método ${business.name})` },
  { name: 'Limpeza de pele', area: 'Facial', text: 'Higienização, extração e cuidado com a pele, no ritmo que ela pede.', book: 'Limpeza de pele' },
  { name: 'Spa facial', area: 'Spa', text: 'Um cuidado facial em clima de spa, para a pele e para a mente descansarem.', book: 'Spa facial' },
  { name: 'Day Spa', area: 'Spa', text: 'Uma pausa inteira: luz baixa, toalhas enroladas com fita e uma bandeja preparada com carinho.', book: 'Day Spa', photo: photos.dayspa, anchor: '#dayspa' },
  { name: 'Spa dos pés e reflexologia podal', area: 'Spa', text: 'Escalda-pés e reflexologia podal, para desacelerar a partir dos pés.', book: 'Spa dos pés e reflexologia podal' },
  { name: 'Massagem relaxante', area: 'Corporal', text: 'Para soltar a tensão do dia a dia e sair mais leve.', book: 'Massagem relaxante' },
  { name: 'Projeto Pele de Porcelana', area: 'Facial', text: 'Protocolo em etapas que trabalha textura, poros e luminosidade. Poucas vagas por vez.', book: 'Projeto Pele de Porcelana', anchor: '#porcelana' },
  { name: 'Harmonização facial e corporal', area: 'Facial e corporal', text: 'Preenchimento labial e injetáveis com foco na naturalidade, sempre depois de uma avaliação individual.', book: 'Harmonização (avaliação)', photo: photos.labios },
];

export const porcelain = {
  kicker: 'Projeto Pele de Porcelana',
  quote: ['Tem um protocolo aqui na clínica que eu só faço em ', '5 pacientes', ' por vez.'],
  signature: business.name,
  text: 'O Pele de Porcelana é um protocolo em etapas que trabalha textura, poros e luminosidade da pele. Como o acompanhamento é próximo, ele é feito com poucas pacientes ao mesmo tempo. A indicação e o número de sessões são definidos na avaliação.',
  steps: ['Textura', 'Poros', 'Luminosidade'],
  seats: 5,
  cta: 'Perguntar sobre as vagas',
};

export const dayspa = {
  kicker: 'Day Spa',
  title: 'À luz baixa,',
  script: 'um dia só seu',
  text: 'Luz quente, toalhas enroladas com fita, taças e uma bandeja preparada para você. O Day Spa, o spa facial e o spa dos pés com reflexologia são cuidados pensados para desacelerar.',
  list: ['Day Spa', 'Spa facial', 'Spa dos pés e reflexologia podal', 'Massagem relaxante'],
};

export const club = {
  kicker: 'Clube da Estética',
  title: 'O cuidado',
  script: 'todo mês',
  text: `Sessões todo mês, com o acompanhamento de ${first}. Para quem quer manter o cuidado em dia, sem pausas longas. Os detalhes do clube são passados pelo WhatsApp.`,
  months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  cta: 'Quero saber do clube',
};

// Os mesmos cuidados do vale-presente de Natal da clínica.
export const gift = {
  kicker: 'Vale-presente',
  title: 'Escolha um momento',
  script: 'só seu',
  season: 'Especial de Natal',
  text: 'Dê de presente um cuidado de verdade. Escreva os nomes, escolha o momento e peça o vale pelo WhatsApp.',
  options: ['Drenagem linfática', 'Reflexologia podal', 'Limpeza de pele', 'Spa facial', 'Day Spa'],
  message: (item: string, to: string, from: string) =>
    `Olá, ${first}! Quero um vale-presente de ${item}${to ? ` para ${to}` : ''}${from ? `, de ${from}` : ''}.`,
};

export { faq } from './faq';
