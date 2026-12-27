const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: `/${string}`): string => `${basePath}${path}`;

export const routes = {
  home: withBase('/'),
  companies: withBase('/pro-firmy/'),
  individuals: withBase('/pro-jednotlivce/'),
  about: withBase('/o-mne/'),
  testimonials: withBase('/reference/'),
  contact: withBase('/kontakt/'),
} as const;

export const mainNavigation = [
  { label: 'Pro firmy', href: routes.companies },
  { label: 'Pro jednotlivce', href: routes.individuals },
  { label: 'O mně', href: routes.about },
  { label: 'Reference', href: routes.testimonials },
  { label: 'Kontakt', href: routes.contact },
] as const;

const serviceLabels = {
  'rozvoj-vedoucich': 'Rozvoj vedoucích',
  'rozvoj-tymu': 'Rozvoj týmů a facilitace',
  workshopy: 'Workshopy a vzdělávání',
  'hr-partnerstvi': 'HR partnerství a mentoring',
} as const;

export type ServiceSlug = keyof typeof serviceLabels;

export const serviceHref = (slug: ServiceSlug): string => `${routes.companies}${slug}/`;

export const serviceNavigation = (Object.keys(serviceLabels) as ServiceSlug[]).map((slug) => ({
  slug,
  label: serviceLabels[slug],
  href: serviceHref(slug),
}));
