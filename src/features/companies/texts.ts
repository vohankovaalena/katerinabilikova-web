import { localized } from '@shared/i18n/locale';
import { freeConsultationCta } from '@shared/i18n/texts';

export const texts = {
  audience: localized({
    cs: { title: 'Pro koho jsou moje služby?' },
    en: { title: 'Who are my services for?' },
  }),
  faq: localized({
    cs: { title: 'Časté otázky' },
    en: { title: 'Frequently asked questions' },
  }),
  hero: localized({
    cs: {
      title: 'Firma poroste s lidmi, kteří rostou s ní',
      lead: 'Pomáhám majitelům, HR i vedoucím lépe pracovat s lidmi, rozvíjet týmy a předávat odpovědnost.',
      cta: freeConsultationCta.cs,
      alt: 'Katka Bíliková se směje a gestikuluje',
    },
    en: {
      title: 'A company grows with people who grow with it',
      lead: 'I help owners, HR and managers work better with people, develop teams and hand over responsibility.',
      cta: freeConsultationCta.en,
      alt: 'Katka Bíliková laughing and gesturing',
    },
  }),
  yoga: localized({
    cs: {
      title: 'Firemní jóga a wellbeing',
      lead: 'Nabízím firmám lekce jógy a pohybové aktivity, které pomáhají uvolnit tělo, zklidnit mysl a na chvíli vystoupit z každodenního pracovního tempa. Nemusíte mít žádné předchozí zkušenosti ani zvláštní fyzickou kondici.',
      cta: 'Zeptat se na jógu',
      alt: 'Jógová pozice v nízkém výpadu před nástěnnou malbou mandaly',
    },
    en: {
      title: 'Corporate yoga and wellbeing',
      lead: 'I offer companies yoga classes and movement activities that help people release tension, calm the mind and step out of the daily pace of work for a while. No previous experience or particular level of fitness is needed.',
      cta: 'Ask about yoga',
      alt: 'Yoga low lunge in front of a mandala wall painting',
    },
  }),
};
