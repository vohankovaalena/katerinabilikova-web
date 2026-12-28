import type { Localized } from '@shared/i18n/locale';
import type { TitledText } from '@shared/types';

export const principles: Localized<readonly TitledText[]> = {
  cs: [
    {
      title: 'Otevírám nové dveře',
      text: 'Baví mě hledat s lidmi souvislosti a zkoušet cesty, které třeba dosud neviděli.',
    },
    { title: 'Nenosím hotová řešení', text: 'Nečekejte ode mě hotová řešení ani to, že práci odvedu za vás.' },
    {
      title: 'Stojím ve vašem rohu',
      text: 'Budu vás podporovat, pomáhat vám hledat směr a v pravou chvíli vám nabídnu i upřímný pohled, který nemusí být vždy pohodlný.',
    },
  ],
  en: [
    {
      title: 'I open new doors',
      text: 'I enjoy looking for connections with people and trying paths they may not have seen before.',
    },
    { title: "I don't bring ready-made answers", text: "Don't expect ready-made answers from me, or that I will do the work for you." },
    {
      title: 'I am in your corner',
      text: 'I will support you, help you find your direction and, when the time is right, offer an honest view that may not always be comfortable.',
    },
  ],
};

export const qualifications: Localized<readonly { title: string; note?: string }[]> = {
  cs: [
    {
      title: 'Akreditovaný roční koučovací výcvik EMCC',
      note: '2023, společnost FBE, vedení Milan Bobek a Jan Trojánek',
    },
    { title: 'Vystudovaná podniková ekonomka' },
    {
      title: 'Lektorka jógy',
      note: 'Power Yoga Akademie Vaška Krejčíka, certifikát Jógové pozice zdravě (IQ Pohyb)',
    },
    { title: 'Průběžné vzdělávání', note: 'Komunikace, osobní rozvoj a práce se skupinami' },
    { title: 'Facilitační výcvik ve Škole improvizace', note: 'Plánuji absolvovat v roce 2027' },
  ],
  en: [
    {
      title: 'One-year EMCC-accredited coach training',
      note: '2023, FBE, led by Milan Bobek and Jan Trojánek',
    },
    { title: 'Degree in business economics' },
    {
      title: 'Yoga teacher',
      note: 'Power Yoga Akademie of Vašek Krejčík, certificate in healthy yoga postures (Jógové pozice zdravě, IQ Pohyb)',
    },
    { title: 'Continuous education', note: 'Communication, personal development and working with groups' },
    { title: 'Facilitation training at Škola improvizace (School of Improvisation)', note: 'Planned for 2027' },
  ],
};
