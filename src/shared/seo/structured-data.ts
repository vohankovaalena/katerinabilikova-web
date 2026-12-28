/** Strukturovaná data (schema.org) pro vyhledávače. Jen údaje, které jsou i na webu. */
import { getRoutes } from '@shared/config/routes';
import { contact, site, siteTexts } from '@shared/config/site';
import type { Locale, Localized } from '@shared/i18n/locale';

export type SchemaNode = Readonly<Record<string, unknown>>;

const expertise: Localized<{ credential: string; topics: readonly string[] }> = {
  cs: {
    credential: 'Akreditovaný roční koučovací výcvik EMCC',
    topics: ['Koučink', 'Rozvoj vedoucích', 'Rozvoj týmů a facilitace', 'HR partnerství a mentoring', 'Kariérní poradenství', 'Jóga'],
  },
  en: {
    credential: 'One-year EMCC-accredited coach training',
    topics: ['Coaching', 'Leadership development', 'Team development and facilitation', 'HR partnership and mentoring', 'Career counselling', 'Yoga'],
  },
};

const summary: Localized<string> = {
  cs: 'Koučink, rozvoj vedoucích a týmů, workshopy a HR partnerství pro malé a střední firmy, kariérní poradenství pro jednotlivce.',
  en: 'Coaching, leadership and team development, workshops and HR partnership for small and medium-sized companies, career counselling for individuals.',
};

const cities: Localized<readonly string[]> = {
  cs: ['Příbram', 'Praha', 'Plzeň'],
  en: ['Příbram', 'Prague', 'Pilsen'],
};

const citySchema = (locale: Locale): SchemaNode[] => cities[locale].map((name) => ({ '@type': 'City', name }));

/** Zástupné texty v hranatých závorkách do strukturovaných dat nepatří. */
export const isComplete = (text: string): boolean => !text.includes('[');

const personId = (origin: URL): string => new URL(`${getRoutes('cs').home}#katka-bilikova`, origin).href;
const businessId = (origin: URL): string => new URL(`${getRoutes('cs').home}#sluzby`, origin).href;

/** Kdo za webem stojí. Stejný základ je na každé stránce. */
export function siteSchema(locale: Locale, origin: URL, image: URL): SchemaNode[] {
  const url = new URL(getRoutes(locale).home, origin).href;
  const { tagline } = siteTexts[locale];
  const { credential, topics } = expertise[locale];
  const contactDetails = { url, image: image.href, telephone: contact.phone, email: contact.email };

  return [
    {
      '@type': 'Person',
      '@id': personId(origin),
      name: site.name,
      alternateName: contact.registeredName,
      jobTitle: tagline,
      worksFor: { '@id': businessId(origin) },
      ...contactDetails,
      sameAs: contact.linkedInUrl && [contact.linkedInUrl],
      knowsLanguage: ['cs', 'en'],
      knowsAbout: topics,
      hasCredential: { '@type': 'EducationalOccupationalCredential', name: credential },
    },
    {
      '@type': 'ProfessionalService',
      '@id': businessId(origin),
      name: `${site.name} – ${tagline}`,
      description: summary[locale],
      ...contactDetails,
      founder: { '@id': personId(origin) },
      areaServed: citySchema(locale),
      legalName: contact.registeredName,
      address: contact.registeredAddress && {
        '@type': 'PostalAddress',
        streetAddress: contact.registeredAddress.street,
        addressLocality: contact.registeredAddress.city,
        postalCode: contact.registeredAddress.postalCode,
        addressCountry: 'CZ',
      },
      identifier: contact.companyId && { '@type': 'PropertyValue', propertyID: 'IČO', value: contact.companyId },
    },
    { '@type': 'WebSite', name: site.name, url, inLanguage: locale, publisher: { '@id': personId(origin) } },
  ];
}

export const faqSchema = (items: readonly { question: string; answer: string }[]): SchemaNode => ({
  '@type': 'FAQPage',
  mainEntity: items
    .filter(({ answer }) => isComplete(answer))
    .map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
});

interface ServiceInfo {
  locale: Locale;
  name: string;
  description: string;
  url: string;
}

export const serviceSchema = (origin: URL, { locale, ...service }: ServiceInfo): SchemaNode => ({
  '@type': 'Service',
  ...service,
  provider: { '@id': businessId(origin) },
  areaServed: citySchema(locale),
});

export const breadcrumbSchema = (origin: URL, items: readonly { label: string; href: string }[]): SchemaNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(({ label, href }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: label,
    item: new URL(href, origin).href,
  })),
});

/** Zapíše uzly jako obsah značky <script>, znak < by ji mohl předčasně ukončit. */
export const toJsonLd = (nodes: readonly SchemaNode[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replaceAll('<', '\\u003c');
