interface SiteContact {
  phone?: string;
  email?: string;
  linkedInUrl?: string;
  calendarUrl?: string;
  registeredName?: string;
  registeredAddress?: string;
  companyId?: string;
}

export const site = {
  name: 'Katka Bíliková',
  tagline: 'Koučka a HR partnerka',
  serviceArea: 'Příbram a okolí, Praha, Plzeň, online',
  /** Dokud je web rozpracovaný, vyhledávače ho neindexují. Před spuštěním nastavte na false. */
  isDraft: true,
} as const;

/** Nevyplněné údaje se na webu zobrazí jako zástupný text v hranatých závorkách. */
export const contact: SiteContact = {};
