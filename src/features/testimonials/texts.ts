import { localized } from '@shared/i18n/locale';

export const texts = {
  caseStory: localized({
    cs: { title: 'Příběh jedné spolupráce' },
    en: { title: 'The story of one collaboration' },
  }),
  companyQuotePlaceholder: localized({
    cs: { author: '[Jméno, pozice, firma]' },
    en: { author: '[Name, position, company]' },
  }),
  hero: localized({
    cs: {
      title: 'Co se změnilo, řeknou nejlépe klienti',
      lead: 'Zkušenosti firem i jednotlivců, se kterými jsem pracovala.',
    },
    en: {
      title: 'Clients can best tell you what has changed',
      lead: 'Experiences of the companies and individuals I have worked with.',
    },
  }),
  /** Reference jsou původně česky, poznámka o překladu je proto jen v angličtině. */
  testimonialCard: localized<{ translationNote?: string }>({
    cs: {},
    en: { translationNote: 'Translated from Czech' },
  }),
};
