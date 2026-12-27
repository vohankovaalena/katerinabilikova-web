import type { Testimonial } from './types';

export const individualTestimonials: readonly Testimonial[] = [
  {
    author: 'Renata B.',
    role: 'Advokátka',
    excerpt:
      'Jestli potřebujete nasměrovat ve svém osobním či pracovním životě, hledáte empatii, ale zároveň stojíte i o názor, jak se na věci dívat z jiné perspektivy a jak se k nim postavit z různých úhlů, tak Katka je ten správný člověk pro vás.',
    paragraphs: [
      'Najít kouče, který Vám rozumí, je často běh na dlouhou trať. Já jsem měla to štěstí, že si v podstatě Katka našla mě. Jestli potřebujete nasměrovat ve svém osobním či pracovním životě, hledáte empatii, ale zároveň stojíte i o názor, jak se na věci dívat z jiné perspektivy a jak se k nim postavit z různých úhlů, tak Katka je ten správný člověk pro vás.',
      'Už naše úvodní setkání mě donutilo nejen o věcech přemýšlet a mluvit, ale také jednat.',
      'Zároveň jsme ale otevřely otázky, u kterých jsem ani nevěděla, že si je potřebuju zodpovědět, což ve mně vzbudilo motivaci řešit věci v širším kontextu tak, aby vedly k dlouhodobé kýžené změně. Katka je v jednání velmi příjemná, dokáže situaci rychle pochopit a ví, jak postupovat, aby to dávalo smysl nejen při našem setkání, ale i v reálném životě. Těším se na naši další spolupráci.',
    ],
  },
  {
    author: 'Veronika P.',
    role: 'Change manager',
    excerpt:
      'Potřebovala jsem dát na stůl všechny argumenty pro a proti, říct to všechno nahlas a sledovat, co se mi díky zkušenému vedení vyjeví.',
    paragraphs: [
      'Vrátit se při mateřské na částečný úvazek do práce nebo ne? S tím jsem za Katkou šla. Bylo to pro mne v tu chvíli jako neřešitelná úloha, stresovalo mě, jak se v tom nedokážu sama pořádně vyznat.',
      'Potřebovala jsem dát na stůl všechny argumenty pro a proti, říct to všechno nahlas a sledovat, co se mi díky zkušenému vedení vyjeví. Moje rozhodnutí nakonec padlo a navíc jsem se popasovala se strachy, které mě trápily. A to vše během jednoho sezení. Koučink s Katkou je chvíle pro tebe, ať už řešíš cokoliv.',
    ],
  },
  {
    author: 'Petra P.',
    role: 'Účetní',
    excerpt:
      'Svým koučinkem mi pomohla poodhalit, co mne ve skutečnosti pálí a také přijít na to, jak s tím pracovat. Moc její služby doporučuji!',
    paragraphs: [
      'Kačka je moc milá a vždy, když se setkáme, na mě sálá příjemná energie. Svým koučinkem mi pomohla poodhalit, co mne ve skutečnosti pálí a také přijít na to, jak s tím pracovat. Moc její služby doporučuji!',
      'Jóga s ní je boží.',
    ],
  },
  {
    author: 'Jana V.',
    role: 'Manažerka',
    excerpt:
      'Kačka je profík, který Vám připraví hodinu jógy na míru, dle Vašich možností. Vše probíhá v jemnosti a já odcházím nejen uvolněná a s protaženým tělem, ale také s chutí vrátit se na další hodinu jógy.',
    paragraphs: [
      'V domě jógy navštěvuji individuální lekce s lektorkou Katkou Bílikovou. Kačka je profík, který Vám připraví hodinu jógy na míru, dle Vašich možností. Vše probíhá v jemnosti a já odcházím nejen uvolněná a s protaženým tělem, ale také s chutí vrátit se na další hodinu jógy. Káťo, moc děkuji za tvůj skvělý přístup. Mohu jen doporučit!',
    ],
  },
];

export const caseStory = [
  { title: 'Situace', text: '[S čím klient přišel]' },
  { title: 'Co jsme dělali', text: '[Forma a průběh spolupráce]' },
  { title: 'Co se změnilo', text: '[Konkrétní výsledek]' },
] as const;
