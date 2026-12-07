// Perguntas frequentes (revisar com a clínica antes de publicar). Sem imagens: o build também lê este arquivo.
import { business } from './business';

const first = business.name.split(' ')[0];

export const faq = [
  { q: 'Onde fica a clínica?', a: `Na ${business.street}, ${business.neighborhood}, em ${business.city} (${business.state}).` },
  { q: 'Qual o horário de atendimento?', a: 'De terça a sexta, das 9h às 20h, e aos sábados, das 9h às 16h.' },
  { q: 'Como faço para agendar?', a: `Pelo WhatsApp ${business.phoneDisplay}. É só mandar uma mensagem dizendo o cuidado que você procura.` },
  { q: `O que é o Método ${business.name} de drenagem?`, a: `É a forma de drenagem linfática que ${first} desenvolveu ao longo de mais de 25 anos de prática. Na avaliação, ela explica como funciona e indica a frequência para o seu caso.` },
  { q: 'O que é o Projeto Pele de Porcelana?', a: 'Um protocolo facial em etapas que trabalha textura, poros e luminosidade, feito com poucas pacientes por vez para manter o acompanhamento próximo.' },
  { q: 'Como funciona o vale-presente?', a: 'Você escolhe o cuidado, informa o nome de quem vai receber e combina os detalhes com a clínica pelo WhatsApp.' },
  { q: 'O que é o Clube da Estética?', a: 'Um acompanhamento com sessões todo mês. Os cuidados incluídos e os valores são passados pelo WhatsApp.' },
  { q: 'Os resultados são iguais para todo mundo?', a: 'Não. Cada pele e cada corpo respondem de um jeito. Por isso todo cuidado começa com uma avaliação individual.' },
];
