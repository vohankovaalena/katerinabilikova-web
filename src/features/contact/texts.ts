import { localized } from '@shared/i18n/locale';

export const texts = {
  booking: localized({
    cs: {
      title: 'Raději si rovnou vyberete termín?',
      lead: 'Úvodní konzultaci si můžete rezervovat přímo v kalendáři.',
      cta: 'Otevřít kalendář',
      noCalendar: '[Odkaz na kalendář]',
      billing: 'Fakturační údaje',
      alt: 'Katka Bíliková sedí v křesle',
    },
    en: {
      title: 'Would you rather pick a time straight away?',
      lead: 'You can book your initial consultation directly in the calendar.',
      cta: 'Open the calendar',
      noCalendar: '[Calendar link]',
      billing: 'Billing details',
      alt: 'Katka Bíliková sitting in an armchair',
    },
  }),
  contactForm: localized({
    cs: {
      title: 'Napište mi, co řešíte',
      reply: 'Ozvu se do [X] pracovních dnů.',
      name: 'Jméno',
      email: 'E-mail',
      phone: 'Telefon (nepovinné)',
      audience: 'Píšu za',
      audiences: ['Firma', 'Jednotlivec'],
      message: 'S čím přicházíte?',
      submit: 'Odeslat zprávu',
      note: 'Otevře se váš e-mailový program s připravenou zprávou.',
      privacy: 'Jak nakládám s osobními údaji',
      disabled: '[Odesílání se zapne po doplnění e-mailu]',
      subject: 'Zpráva z webu',
    },
    en: {
      title: 'Tell me what you are dealing with',
      reply: 'I will get back to you within [X] working days.',
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      audience: 'I am writing as',
      audiences: ['A company', 'An individual'],
      message: 'What brings you here?',
      submit: 'Send message',
      note: 'Your email app will open with the message ready to send.',
      privacy: 'How I handle personal data',
      disabled: '[Sending will be enabled once an email address is added]',
      subject: 'Message from the website',
    },
  }),
  hero: localized({
    cs: {
      title: 'Začněme rozhovorem',
      lead: 'Ozvěte se mi s tím, co aktuálně řešíte. Úvodní firemní konzultace je zdarma, osobně i online, česky i anglicky.',
    },
    en: {
      title: "Let's start with a conversation",
      lead: 'Tell me what you are dealing with right now. The initial consultation for companies is free, in person or online, in Czech or English.',
    },
  }),
};
