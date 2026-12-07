// Dados da clínica (sem imagens), usados pelo site e pelo build (JSON-LD, llms.txt).
// Fonte: Instagram @taniabritodra, conferido em 06/12/2026 (PDF da 03 Agency).
// CONFIRMAR com a Tânia: registro profissional, quem faz os injetáveis, domingo/segunda fechados.

export const business = {
  name: 'Tânia Brito',
  legalName: 'Tânia Brito Estética Facial e Corporal',
  nickname: 'Dra. da Beleza',
  logoLine: 'Doutora da Beleza',
  category: 'Estética facial e corporal',
  monogramLetters: 'tb',
  city: 'São José do Rio Preto',
  cityShort: 'Rio Preto',
  state: 'SP',
  neighborhood: 'Alto Rio Preto',
  street: 'R. Floriano Peixoto, 3464',
  postalCode: '', // CONFIRMAR CEP
  phoneDisplay: '(17) 98119-9441',
  phoneIntl: '+55-17-98119-9441',
  whatsapp: '5517981199441',
  instagram: { handle: '@taniabritodra', url: 'https://www.instagram.com/taniabritodra/' },
  // Dias em que atende (0 = domingo). Domingo e segunda: fechado (CONFIRMAR).
  hours: [
    { label: 'Terça a sexta', days: [2, 3, 4, 5], open: '09:00', close: '20:00' },
    { label: 'Sábado', days: [6], open: '09:00', close: '16:00' },
  ],
  closedLabel: 'Domingo e segunda',
  professional: {
    name: 'Tânia Brito',
    registry: '', // CONFIRMAR: formação e número de registro no conselho
  },
  url: 'https://tania-brito.pages.dev', // trocar pelo domínio da clínica
};

export const mapsQuery = `${business.street}, ${business.neighborhood}, ${business.city} - ${business.state}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
export const wa = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
