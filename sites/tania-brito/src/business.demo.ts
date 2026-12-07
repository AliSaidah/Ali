// Dados da clínica (sem imagens), usados pelo site e pelo build (JSON-LD, llms.txt).
// DEMONSTRAÇÃO: nome, endereço e contatos fictícios.
// (demo: sem pendências)

export const business = {
  name: 'Helena Duarte',
  legalName: 'Helena Duarte Estética',
  nickname: 'Estética com alma',
  logoLine: 'Estética e bem-estar',
  category: 'Estética facial e corporal',
  monogramLetters: 'hd',
  city: 'Cidade Exemplo',
  cityShort: 'Exemplo',
  state: 'SP',
  neighborhood: 'Jardim Exemplo',
  street: 'Rua das Camélias, 100',
  postalCode: '', // CONFIRMAR CEP
  phoneDisplay: '(00) 90000-0000',
  phoneIntl: '+55-00-90000-0000',
  whatsapp: '',
  instagram: { handle: '@helenaduarte.exemplo', url: 'https://www.instagram.com/' },
  // Dias em que atende (0 = domingo). Domingo e segunda: fechado (CONFIRMAR).
  hours: [
    { label: 'Terça a sexta', days: [2, 3, 4, 5], open: '09:00', close: '20:00' },
    { label: 'Sábado', days: [6], open: '09:00', close: '16:00' },
  ],
  closedLabel: 'Domingo e segunda',
  professional: {
    name: 'Helena Duarte',
    registry: '', // CONFIRMAR: formação e número de registro no conselho
  },
  url: 'https://exemplo.com.br', // trocar pelo domínio da clínica
};

export const mapsQuery = `${business.street}, ${business.neighborhood}, ${business.city} - ${business.state}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
export const wa = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
