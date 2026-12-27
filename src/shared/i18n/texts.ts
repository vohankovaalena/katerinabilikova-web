import { localized } from './locale';

export const texts = {
  consultationPanel: localized({
    cs: {
      title: 'Úvodní firemní konzultace zdarma',
      text: 'Ozvěte se mi s tím, co aktuálně řešíte. Společně probereme vaše potřeby a očekávání.',
      cta: 'Domluvit úvodní konzultaci zdarma',
    },
    en: {
      title: 'Free initial consultation for companies',
      text: 'Tell me what you are dealing with right now. Together we will go through your needs and expectations.',
      cta: 'Book a free initial consultation',
    },
  }),
  contactFacts: localized({
    cs: { phone: 'Telefon', email: 'E-mail', area: 'Kde působím' },
    en: { phone: 'Phone', email: 'Email', area: 'Where I work' },
  }),
  footer: localized({
    cs: {
      services: 'Služby pro firmy',
      pages: 'Web',
      contact: 'Kontakt',
      audience: 'pro firmy i jednotlivce',
      phone: 'telefon',
      email: 'e-mail',
      companyId: 'IČ',
      missing: '[doplnit]',
      languages: 'Česky i anglicky.',
      emcc: 'společně s ČAKO od roku 2018',
    },
    en: {
      services: 'Services for companies',
      pages: 'Website',
      contact: 'Contact',
      audience: 'for companies and individuals',
      phone: 'phone',
      email: 'email',
      companyId: 'Company ID (IČ)',
      missing: '[to be added]',
      languages: 'In Czech and English.',
      emcc: 'together with ČAKO since 2018',
    },
  }),
  header: localized({
    cs: { menu: 'Hlavní menu', cta: 'Domluvit konzultaci' },
    en: { menu: 'Main menu', cta: 'Book a consultation' },
  }),
  languageSwitch: localized({
    cs: { label: 'Jazyk' },
    en: { label: 'Language' },
  }),
  layout: localized({
    cs: { ogLocale: 'cs_CZ', skipLink: 'Přeskočit na obsah' },
    en: { ogLocale: 'en_GB', skipLink: 'Skip to content' },
  }),
};
