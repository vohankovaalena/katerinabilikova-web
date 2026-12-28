import { localized } from './locale';

/** Hlavní výzva webu, opakuje se na několika stránkách. */
export const freeConsultationCta = localized({
  cs: 'Domluvit úvodní konzultaci zdarma',
  en: 'Book a free initial consultation',
});

export const texts = {
  businessIdentity: localized({
    cs: {
      fullName: '[celé jméno dle rejstříku]',
      address: '[adresa sídla]',
      companyId: 'IČ',
      missing: '[doplnit]',
    },
    en: {
      fullName: '[full registered name]',
      address: '[registered address]',
      companyId: 'Company ID (IČ)',
      missing: '[to be added]',
    },
  }),
  consultationPanel: localized({
    cs: {
      title: 'Úvodní firemní konzultace zdarma',
      text: 'Ozvěte se mi s tím, co aktuálně řešíte. Společně probereme vaše potřeby a očekávání.',
      cta: freeConsultationCta.cs,
    },
    en: {
      title: 'Free initial consultation for companies',
      text: 'Tell me what you are dealing with right now. Together we will go through your needs and expectations.',
      cta: freeConsultationCta.en,
    },
  }),
  contactFacts: localized({
    cs: { phone: 'Telefon', email: 'E-mail', area: 'Kde působím' },
    en: { phone: 'Phone', email: 'Email', area: 'Where I work' },
  }),
  cooperationSteps: localized({
    cs: [
      { title: 'Ozvete se', text: 'Ozvete se mi s tím, co aktuálně řešíte.' },
      { title: 'Úvodní rozhovor', text: 'Společně probereme vaše potřeby a očekávání.' },
      { title: 'Návrh na míru', text: 'Navrhnu vhodnou formu a rozsah spolupráce.' },
      { title: 'Společná práce', text: 'Pustíme se do práce a průběžně vyhodnocujeme, kam se posouváme.' },
    ],
    en: [
      { title: 'You get in touch', text: 'You tell me what you are dealing with right now.' },
      { title: 'Initial conversation', text: 'Together we go through your needs and expectations.' },
      { title: 'Tailored proposal', text: 'I suggest a suitable form and scope for our work.' },
      { title: 'Working together', text: 'We get to work and regularly review the progress we are making.' },
    ],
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
      privacy: 'Ochrana osobních údajů',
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
      privacy: 'Privacy policy',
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
  panel: localized({
    cs: { alt: 'Katka Bíliková se usmívá u notebooku' },
    en: { alt: 'Katka Bíliková smiling at her laptop' },
  }),
};
