export type Locale = 'cs' | 'en';

export type Localized<T> = Readonly<Record<Locale, T>>;

/** Převede `Astro.currentLocale` na jazyk webu. Výchozí je čeština. */
export const toLocale = (value: string | undefined): Locale => (value === 'en' ? 'en' : 'cs');

/** Texty v obou jazycích. Když v angličtině něco chybí nebo přebývá, neprojde kontrola typů. */
export const localized = <T>(texts: { cs: T; en: NoInfer<T> }): Localized<T> => texts;
