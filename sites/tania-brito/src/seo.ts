// Dados estruturados e llms.txt gerados no build a partir de business.ts.
import { business, mapsHref } from './business';

const dayCodes = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const services = [
  'Drenagem linfática', 'Limpeza de pele', 'Spa facial', 'Day Spa', 'Spa dos pés e reflexologia podal',
  'Massagem relaxante', 'Projeto Pele de Porcelana', 'Harmonização facial e corporal', 'Clube da Estética',
];

export function jsonLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['HealthAndBeautyBusiness', 'DaySpa'],
    '@id': `${business.url}/#clinica`,
    name: business.legalName,
    alternateName: [business.name, business.nickname],
    description,
    url: business.url,
    telephone: business.phoneIntl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.state,
      ...(business.postalCode ? { postalCode: business.postalCode } : {}),
      addressCountry: 'BR',
    },
    hasMap: mapsHref,
    areaServed: { '@type': 'City', name: business.city },
    openingHoursSpecification: business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => dayCodes[d]),
      opens: h.open,
      closes: h.close,
    })),
    sameAs: [business.instagram.url],
    founder: { '@type': 'Person', name: business.professional.name },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cuidados',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })),
    },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function llmsTxt(description: string, faq: { q: string; a: string }[]) {
  const hours = business.hours.map((h) => `${h.label}: ${h.open.replace(':00', 'h')} às ${h.close.replace(':00', 'h')}`).join('; ');
  return `# ${business.legalName}

> ${description}

## Clínica
- Nome: ${business.name} ("${business.nickname}")
- Endereço: ${business.street}, ${business.neighborhood}, ${business.city} - ${business.state}
- Horário: ${hours}. ${business.closedLabel}: fechado.
- WhatsApp: ${business.phoneDisplay}
- Instagram: ${business.instagram.url}

## Cuidados
${services.map((s) => `- ${s}`).join('\n')}

## Perguntas frequentes
${faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
}
