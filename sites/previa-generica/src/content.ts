// Prévia genérica: o mesmo site serve para várias clínicas.
// Troque o nome pelo endereço: ?nome=Clínica%20Bella&cidade=Mirassol&whats=5517999999999
const q = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();

const AGENCY_WHATS = '5517997880060';

export const clinic = {
  name: (q.get('nome') || 'Clínica Lume').trim(),
  city: (q.get('cidade') || 'São José do Rio Preto').trim(),
  // Sem o WhatsApp da clínica, os botões levam ao WhatsApp da agência.
  whatsapp: (q.get('whats') || AGENCY_WHATS).replace(/\D/g, ''),
};

// "Clínica Lume" vira prefixo pequeno ("Clínica") + nome grande ("Lume").
const PREFIXES = ['clínica', 'clinica', 'studio', 'estúdio', 'estudio', 'espaço', 'espaco', 'instituto', 'centro', 'dra.', 'dr.', 'ateliê', 'atelie'];
export function splitName(name: string) {
  const words = name.split(/\s+/);
  if (words.length > 1 && PREFIXES.includes(words[0].toLowerCase())) {
    let i = 1;
    if (['de', 'da', 'do'].includes(words[1]?.toLowerCase())) i = 2;
    return { prefix: words.slice(0, i).join(' '), main: words.slice(i).join(' ') };
  }
  return { prefix: '', main: name };
}

export const wa = (msg: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

export const treatments = [
  { n: '01', name: 'Harmonização facial', text: 'Planejamento feito a partir dos traços de cada rosto, com avaliação antes de qualquer aplicação.' },
  { n: '02', name: 'Bioestimuladores de colágeno', text: 'Indicados para firmeza e qualidade da pele, em sessões planejadas ao longo do tempo.' },
  { n: '03', name: 'Toxina botulínica', text: 'Aplicação com dose e pontos definidos na consulta, para suavizar linhas de expressão.' },
  { n: '04', name: 'Limpeza de pele profunda', text: 'Higienização, extração e hidratação, com protocolo escolhido para o seu tipo de pele.' },
  { n: '05', name: 'Peelings e skincare', text: 'Renovação da pele com ativos indicados na avaliação e cuidados para continuar em casa.' },
  { n: '06', name: 'Estética corporal', text: 'Drenagem, massagem modeladora e tecnologias corporais, combinadas conforme a avaliação.' },
];

export const preview = {
  enabled: true,
  agency: '03 Agency',
  whatsapp: AGENCY_WHATS,
};
