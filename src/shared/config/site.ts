import type { Localized } from '@shared/i18n/locale';

interface SiteContact {
  phone?: string;
  email?: string;
  linkedInUrl?: string;
  calendarUrl?: string;
  registeredName?: string;
  registeredAddress?: { street: string; district: string; postalCode: string; city: string };
  companyId?: string;
}

export const site = {
  name: 'Katka Bíliková',
  /** Dokud je web rozpracovaný, vyhledávače ho neindexují. Před spuštěním nastavte na false. */
  isDraft: true,
} as const;

/** Nevyplněné údaje se na webu zobrazí jako zástupný text v hranatých závorkách. */
export const contact: SiteContact = {
  phone: '+420 728 236 393',
  email: 'smolkova.kat@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/kate%C5%99ina-b%C3%ADlikov%C3%A1-2a0111114/',
  registeredName: 'Kateřina Bíliková',
  registeredAddress: { street: 'K Hatím 512', district: 'Příbram III', postalCode: '261 01', city: 'Příbram' },
  companyId: '19424141',
};

export const siteTexts: Localized<{ tagline: string; serviceArea: string }> = {
  cs: { tagline: 'Koučka a HR partnerka', serviceArea: 'Příbram a okolí, Praha, Plzeň, online' },
  en: { tagline: 'Coach and HR partner', serviceArea: 'Příbram and surroundings, Prague, Pilsen, online' },
};
