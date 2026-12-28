import type { Locale, Localized } from '@shared/i18n/locale';

type Path = `/${string}`;

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: Path): string => `${basePath}${path}`;

const localizedRoutes = {
  cs: {
    home: withBase('/'),
    companies: withBase('/pro-firmy/'),
    individuals: withBase('/pro-jednotlivce/'),
    about: withBase('/o-mne/'),
    testimonials: withBase('/reference/'),
    contact: withBase('/kontakt/'),
    privacy: withBase('/ochrana-osobnich-udaju/'),
  },
  en: {
    home: withBase('/en/'),
    companies: withBase('/en/for-companies/'),
    individuals: withBase('/en/for-individuals/'),
    about: withBase('/en/about/'),
    testimonials: withBase('/en/testimonials/'),
    contact: withBase('/en/contact/'),
    privacy: withBase('/en/privacy/'),
  },
} as const;

type RouteName = keyof (typeof localizedRoutes)['cs'];

export const getRoutes = (locale: Locale): Readonly<Record<RouteName, string>> => localizedRoutes[locale];

const navigationLabels = {
  cs: {
    home: 'Domů',
    companies: 'Pro firmy',
    individuals: 'Pro jednotlivce',
    about: 'O mně',
    testimonials: 'Reference',
    contact: 'Kontakt',
  },
  en: {
    home: 'Home',
    companies: 'Companies',
    individuals: 'Individuals',
    about: 'About',
    testimonials: 'Testimonials',
    contact: 'Contact',
  },
} as const;

const navigationOrder = ['home', 'companies', 'individuals', 'about', 'testimonials', 'contact'] as const;

export const getMainNavigation = (locale: Locale) =>
  navigationOrder.map((name) => ({ label: navigationLabels[locale][name], href: localizedRoutes[locale][name] }));

export const serviceSlugs = ['rozvoj-vedoucich', 'rozvoj-tymu', 'workshopy', 'hr-partnerstvi'] as const;

/** Služba se v kódu označuje českou adresou. */
export type ServiceSlug = (typeof serviceSlugs)[number];

const serviceLinks: Record<ServiceSlug, Localized<{ label: string; path: string }>> = {
  'rozvoj-vedoucich': {
    cs: { label: 'Rozvoj vedoucích', path: 'rozvoj-vedoucich' },
    en: { label: 'Leadership development', path: 'leadership-development' },
  },
  'rozvoj-tymu': {
    cs: { label: 'Rozvoj týmů a facilitace', path: 'rozvoj-tymu' },
    en: { label: 'Team development and facilitation', path: 'team-development' },
  },
  workshopy: {
    cs: { label: 'Workshopy a vzdělávání', path: 'workshopy' },
    en: { label: 'Workshops and training', path: 'workshops' },
  },
  'hr-partnerstvi': {
    cs: { label: 'HR partnerství a mentoring', path: 'hr-partnerstvi' },
    en: { label: 'HR partnership and mentoring', path: 'hr-partnership' },
  },
};

export const servicePath = (slug: ServiceSlug, locale: Locale): string => serviceLinks[slug][locale].path;

export const serviceHref = (slug: ServiceSlug, locale: Locale): string =>
  `${localizedRoutes[locale].companies}${servicePath(slug, locale)}/`;

export const getServiceNavigation = (locale: Locale) =>
  serviceSlugs.map((slug) => ({ label: serviceLinks[slug][locale].label, href: serviceHref(slug, locale) }));

const translatedPages: readonly Localized<string>[] = [
  ...(Object.keys(localizedRoutes.cs) as RouteName[]).map((name) => ({
    cs: localizedRoutes.cs[name],
    en: localizedRoutes.en[name],
  })),
  ...serviceSlugs.map((slug) => ({ cs: serviceHref(slug, 'cs'), en: serviceHref(slug, 'en') })),
];

/** Adresy téže stránky v obou jazycích. Stránka bez překladu (404) je nemá. */
export const findTranslations = (pathname: string): Localized<string> | undefined =>
  translatedPages.find(({ cs, en }) => pathname === cs || pathname === en);
