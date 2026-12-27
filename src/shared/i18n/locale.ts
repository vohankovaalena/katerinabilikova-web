export type Locale = 'cs' | 'en';

export type Localized<T> = Readonly<Record<Locale, T>>;

/** Převede `Astro.currentLocale` na jazyk webu. Výchozí je čeština. */
export const toLocale = (value: string | undefined): Locale => (value === 'en' ? 'en' : 'cs');
