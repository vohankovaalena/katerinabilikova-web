import type { ServiceSlug } from '@shared/config/routes';
import type { ServiceContent } from './types';

export const contentCs: Readonly<Record<ServiceSlug, ServiceContent>> = {
  'rozvoj-vedoucich': {
    name: 'Rozvoj vedoucích a talentovaných zaměstnanců',
    teaser: 'Rozvíjím potenciál zaměstnanců a posiluji vedoucí, aby firma nemusela stát na každodenním zapojení majitele.',
    photoAlt: 'Katka Bíliková sedí v šedém křesle a usmívá se',
    cardPhotoAlt: 'Ruce kolegů skládají dohromady dílky dřevěného puzzle',
    seo: {
      title: 'Rozvoj vedoucích a talentovaných zaměstnanců',
      description: 'Koučink a rozvoj vedoucích ve firmách: delegování, zpětná vazba, předávání odpovědnosti i podpora nových manažerů. Příbram, Praha, Plzeň i online.',
    },
    hero: {
      title: 'Vedoucí, na které se můžete spolehnout',
      lead: 'Pomáhám firmám rozvíjet potenciál zaměstnanců a posilovat kompetence vedoucích pracovníků.',
    },
    situations: [
      {
        title: 'Nejlepší odborník teď vede tým',
        text: 'Práci rozumí, ale vést lidi ho zatím nikdo nenaučil.',
      },
      {
        title: 'Všechno končí u vás',
        text: 'Vedoucí se chodí ptát i na věci, které by mohli rozhodnout sami.',
      },
      {
        title: 'Vedoucí jede na doraz',
        text: 'Hasí, dělá práci za ostatní a na lidi mu nezbývá čas.',
      },
      {
        title: 'Máte v týmu talent',
        text: 'Chcete mu dát prostor k růstu dřív, než ho začne hledat jinde.',
      },
    ],
    intro: {
      title: 'Lidé, kteří rostou a posouvají firmu dál',
      paragraphs: [
        'Podporuji manažery v tom, aby si byli jistější ve své roli, dokázali efektivně vést lidi, přebírat odpovědnost a zvládat každodenní pracovní výzvy.',
        'Majitelům pomáhám budovat kompetentní vedoucí, na které mohou postupně přenášet odpovědnost a díky kterým firma nemusí stát na jejich každodenním zapojení.',
      ],
    },
    topics: [
      {
        title: 'Rozvoj nových vedoucích',
        text: 'Podpora při přechodu z odborné role do vedení lidí, získání jistoty a osvojení základních manažerských dovedností.',
      },
      {
        title: 'Efektivní vedení lidí',
        text: 'Rozvoj komunikace, delegování, poskytování zpětné vazby, motivace a vedení rozvojových rozhovorů.',
      },
      {
        title: 'Předávání odpovědnosti',
        text: 'Podpora majitelů při budování samostatných a kompetentních vedoucích, kteří dokážou převzít odpovědnost za své týmy.',
      },
      {
        title: 'Rozvoj potenciálu a talentů',
        text: 'Identifikace silných stránek zaměstnanců a podpora jejich dalšího profesního růstu.',
      },
      {
        title: 'Zvládání pracovních výzev a změn',
        text: 'Individuální podpora vedoucích i zaměstnanců při změně role, nových odpovědnostech nebo náročných pracovních situacích.',
      },
      {
        title: 'Prevence přetížení a udržitelný výkon',
        text: 'Hledání rovnováhy mezi pracovním nasazením, odpovědností a osobními kapacitami.',
      },
    ],
    formats: {
      title: 'Jak pracuji',
      lead: 'Formu spolupráce přizpůsobuji konkrétní situaci člověka i potřebám firmy.',
      items: [
        { title: 'Individuální koučink' },
        { title: 'Rozvojová setkání' },
        { title: 'Praktické konzultace' },
      ],
    },
  },
  'rozvoj-tymu': {
    name: 'Rozvoj týmů a facilitace',
    teaser: 'Pomáhám týmům lépe komunikovat, hledat společná řešení a využívat potenciál každého člena.',
    photoAlt: 'Katka Bíliková sedí na stoličce a s úsměvem gestikuluje',
    cardPhotoAlt: 'Členové týmu spojují ruce nad hlavami',
    seo: {
      title: 'Rozvoj týmů a facilitace',
      description: 'Facilitace a rozvojová setkání pro týmy: lepší komunikace, vyjasněné role, řešení konfliktů a konkrétní dohody. Příbram, Praha, Plzeň i online.',
    },
    hero: {
      title: 'Týmy, které spolupracují',
      lead: 'Pomáhám týmům lépe komunikovat, hledat společná řešení a využívat potenciál každého člena.',
    },
    situations: [
      {
        title: 'V týmu to skřípe',
        text: 'Napětí cítí všichni, ale nikdo ho nechce otevřít první.',
      },
      {
        title: 'Porady nikam nevedou',
        text: 'Mluví pořád stejní lidé a po schůzce není jasné, kdo co udělá.',
      },
      {
        title: 'Tým je nově složený',
        text: 'Lidé se teprve poznávají a nemají společná pravidla.',
      },
      {
        title: 'Oddělení táhnou každé jinam',
        text: 'Informace se ztrácejí a chyby se hledají u těch druhých.',
      },
    ],
    intro: {
      title: 'Od rozhovorů ke konkrétním dohodám',
      paragraphs: [
        'Vytvářím prostor pro otevřenou diskusi, sdílení různých pohledů a nové nápady. Podporuji týmy při změnách, řešení náročných situací i hledání společného směru.',
        'Díky facilitaci a rozvojovým setkáním pomáhám proměňovat rozhovory v konkrétní dohody a kroky, které posouvají tým i celou firmu dál.',
      ],
    },
    topics: [
      {
        title: 'Zlepšení komunikace a spolupráce',
        text: 'Otevření důležitých témat, vyjasnění očekávání a nastavení funkčních pravidel spolupráce.',
      },
      {
        title: 'Rozproudění nápadů a hledání nových cest',
        text: 'Podpora kreativity, sdílení zkušeností a společné hledání řešení.',
      },
      {
        title: 'Zvládání změn',
        text: 'Zapojení zaměstnanců do změn, pojmenování obav a hledání společného postupu.',
      },
      {
        title: 'Řešení náročných situací',
        text: 'Bezpečné otevření konfliktů, napětí a témat, která tým brzdí.',
      },
      {
        title: 'Sladění týmu a společný směr',
        text: 'Ujasnění priorit, rolí, odpovědností a společných cílů.',
      },
      {
        title: 'Týmová reflexe a rozvoj',
        text: 'Zastavení se nad tím, co funguje, co je potřeba změnit a kam se chce tým posunout.',
      },
    ],
    formats: {
      title: 'Jak pracuji',
      lead: 'Facilitovaná setkání připravuji na míru konkrétní firmě, jejím potřebám a lidem.',
      items: [
        { title: 'Otevřená diskuse' },
        { title: 'Sdílení různých pohledů' },
        { title: 'Konkrétní dohody a kroky' },
      ],
    },
  },
  workshopy: {
    name: 'Workshopy a vzdělávání',
    teaser: 'Praktické workshopy, které vycházejí z reálných pracovních situací a potřeb vaší firmy.',
    photoAlt: 'Katka Bíliková v pletené vestě se vzorem listů',
    cardPhotoAlt: 'Kolegyně u společného stolu s notebooky a grafy, za nimi nástěnka s lístečky',
    seo: {
      title: 'Firemní workshopy a vzdělávání',
      description: 'Praktické workshopy na míru firmě: komunikace a asertivita, manažerské dovednosti, zvládání náročných situací a změn. Příbram, Praha, Plzeň i online.',
    },
    hero: {
      title: 'Vzdělávání, které přináší změnu',
      lead: 'Pomáhám firmám rozvíjet dovednosti zaměstnanců a vedoucích, zlepšovat vzájemnou komunikaci a hledat společná řešení.',
    },
    situations: [
      {
        title: 'Školení proběhla, změna ne',
        text: 'Lidé si odnesli prezentaci a druhý den jeli postaru.',
      },
      {
        title: 'Náročné rozhovory se odkládají',
        text: 'Zpětná vazba nebo nesouhlas zůstávají nevyřčené.',
      },
      {
        title: 'Firma prochází změnou',
        text: 'Lidé jsou nejistí a vedoucí nevědí, jak s tím pracovat.',
      },
      {
        title: 'Vedoucím chybí základ',
        text: 'Potřebují společný jazyk a nástroje, které použijí hned.',
      },
    ],
    intro: {
      title: 'Konkrétní kroky do každodenní práce',
      paragraphs: [
        'Připravuji praktické workshopy a vzdělávací setkání, která vycházejí z reálných pracovních situací a potřeb konkrétní firmy. Pomocí facilitace zase vytvářím prostor pro otevřenou diskusi, sdílení různých pohledů a hledání společného směru.',
        'Mým cílem je, aby si lidé neodnášeli jen nové informace, ale také konkrétní podněty a kroky, které dokážou využít v každodenní práci.',
      ],
    },
    topics: [
      {
        title: 'Rozvoj komunikace a asertivity',
        text: 'Posílení schopnosti otevřeně a s respektem komunikovat, nastavovat hranice a zvládat náročné rozhovory.',
      },
      {
        title: 'Zvládání náročných situací',
        text: 'Praktické techniky pro jednání s nespokojenými zákazníky, řešení konfliktů a zvládání pracovního tlaku.',
      },
      {
        title: 'Rozvoj manažerských dovedností',
        text: 'Zpětná vazba, vedení rozvojových rozhovorů, delegování, motivace a podpora odpovědnosti.',
      },
      {
        title: 'Zlepšení týmové spolupráce',
        text: 'Společné hledání cest k lepší komunikaci, důvěře a efektivnějšímu fungování týmu.',
      },
      {
        title: 'Týmová reflexe a hledání řešení',
        text: 'Otevření důležitých témat, pojmenování problémů a hledání konkrétních kroků ke zlepšení.',
      },
      {
        title: 'Sladění očekávání a zvládání změn',
        text: 'Podpora dialogu mezi vedením a zaměstnanci, vyjasnění priorit a zapojení lidí do společného postupu.',
      },
    ],
    formats: {
      title: 'Jak pracuji',
      lead: 'Workshopy i facilitovaná setkání připravuji na míru konkrétní firmě, jejím potřebám a lidem.',
      items: [
        { title: 'Praktická cvičení' },
        { title: 'Sdílení zkušeností' },
        { title: 'Aktivní zapojení účastníků' },
      ],
    },
  },
  'hr-partnerstvi': {
    name: 'HR partnerství a mentoring',
    teaser: 'Odborná podpora, mentoring a konzultace pro lidi, kteří ve firmách zodpovídají za HR.',
    photoAlt: 'Katka Bíliková sedí na šedé pohovce',
    cardPhotoAlt: 'Dva kolegové jdou s hrnky kávy světlou kanceláří a povídají si',
    seo: {
      title: 'HR partner pro malé a střední firmy',
      description: 'Externí HR partner pro malé a střední firmy: konzultace, mentoring a nastavení procesů od náboru po hodnocení. Příbram, Praha, Plzeň i online.',
    },
    hero: {
      title: 'HR parťák, na kterého se můžete spolehnout',
      lead: 'Poskytuji odbornou podporu, mentoring a konzultace lidem, kteří ve firmách zodpovídají za HR a práci s lidmi.',
    },
    situations: [
      {
        title: 'HR je na všechno samo',
        text: 'Nemáte s kým probrat rozhodnutí, která se týkají lidí.',
      },
      {
        title: 'Jste v HR nově',
        text: 'Učíte se za pochodu a hodila by se vám zkušenější kolegyně.',
      },
      {
        title: 'HR u vás nikdo nemá',
        text: 'Personální věci řeší majitel nebo účetní mezi jinou prací.',
      },
      {
        title: 'Čeká vás složitá situace',
        text: 'Odchod, konflikt nebo změna, kterou nechcete podcenit.',
      },
    ],
    intro: {
      title: 'Od každodenní operativy ke koncepční práci',
      paragraphs: [
        'Ať už jste na HR sami, řešíte nové výzvy, potřebujete si ověřit svůj postup nebo hledáte inspiraci, nabízím vám zkušeného partnera, se kterým můžete sdílet témata, hledat řešení a získat nový pohled na věc.',
        'Pomáhám HR posouvat od každodenní operativy k systematičtější a koncepčnější práci. Společně hledáme cesty, jak nastavit funkční procesy, podpořit vedoucí a lépe reagovat na potřeby zaměstnanců i firmy.',
        'S malými a středními firmami spolupracuji osobně v Příbrami a okolí, v Praze a Plzni, odkudkoliv jinud online.',
      ],
    },
    topics: [
      {
        title: 'HR konzultace a odborná podpora',
        text: 'Společné hledání řešení aktuálních personálních situací, ověření postupů a získání nezávislého pohledu.',
      },
      {
        title: 'Mentoring pro HR profesionály',
        text: 'Podpora personalistů a HR manažerů v jejich profesním růstu, rozhodování a zvládání náročných situací.',
      },
      {
        title: 'Nastavení a rozvoj HR procesů',
        text: 'Konzultace náboru, onboardingu, hodnocení, odměňování, vzdělávání a dalších personálních oblastí.',
      },
      {
        title: 'Podpora při práci s vedoucími',
        text: 'Hledání cest, jak rozvíjet manažerské kompetence, nastavovat odpovědnosti a posilovat spolupráci HR s vedením.',
      },
      {
        title: 'HR projekty a změny',
        text: 'Partnerství při zavádění nových procesů, digitalizaci, výběru HR systémů nebo změnách v organizaci.',
      },
      {
        title: 'Strategický pohled na HR',
        text: 'Pomoc s určováním priorit a hledáním způsobů, jak lépe propojit personální agendu s cíli a potřebami firmy.',
      },
    ],
    formats: {
      title: 'Jak může spolupráce vypadat?',
      items: [
        {
          title: 'Jednorázová konzultace',
          text: 'Když potřebujete probrat konkrétní situaci, získat názor nebo se poradit o dalším postupu.',
        },
        {
          title: 'Pravidelný HR mentoring',
          text: 'Dlouhodobější spolupráce, při které máte k dispozici externího parťáka pro průběžné konzultace, sdílení zkušeností a profesní rozvoj.',
        },
        {
          title: 'Externí HR partnerství',
          text: 'Průběžná podpora při rozvoji HR, nastavování procesů a realizaci konkrétních projektů.',
        },
      ],
      note: 'Nejsem tu od toho, abych kontrolovala vaši práci nebo přebírala vaše kompetence. Chci být partnerem, se kterým můžete otevřeně sdílet, co řešíte, získat nadhled a posunout věci dál.',
    },
  },
};
