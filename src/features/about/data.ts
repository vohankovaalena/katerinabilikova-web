export const principles = [
  {
    title: 'Otevírám nové dveře',
    text: 'Baví mě hledat s lidmi souvislosti a zkoušet cesty, které třeba dosud neviděli.',
  },
  { title: 'Nenosím hotová řešení', text: 'Nečekejte ode mě hotová řešení ani to, že práci odvedu za vás.' },
  {
    title: 'Stojím ve vašem rohu',
    text: 'Budu vás podporovat, pomáhat vám hledat směr a v pravou chvíli vám nabídnu i upřímný pohled, který nemusí být vždy pohodlný.',
  },
] as const;

export const qualifications: readonly { title: string; note?: string }[] = [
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
];
