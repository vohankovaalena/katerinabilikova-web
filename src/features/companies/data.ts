import type { Localized } from '@shared/i18n/locale';
import type { TitledText } from '@shared/types';

export const audience: Localized<readonly TitledText[]> = {
  cs: [
    {
      title: 'Majitelé a jednatelé',
      text: 'Malých a středních firem, kteří chtějí lépe pracovat s lidmi a postupně předávat odpovědnost.',
    },
    {
      title: 'HR manažeři a personalisté',
      text: 'Kteří potřebují odborného partnera, konzultaci nebo podporu.',
    },
    { title: 'Vedoucí pracovníci', text: 'Kteří se chtějí posunout ve své roli.' },
  ],
  en: [
    {
      title: 'Owners and managing directors',
      text: 'Of small and medium-sized companies who want to work better with people and gradually hand over responsibility.',
    },
    {
      title: 'HR managers and HR specialists',
      text: 'Who need a professional partner, a consultation or support.',
    },
    { title: 'Managers and team leaders', text: 'Who want to move forward in their role.' },
  ],
};

export const yogaOffers: Localized<readonly string[]> = {
  cs: [
    'Pravidelné firemní lekce jógy přímo na pracovišti nebo online',
    'Jednorázové lekce jako součást firemních dnů, teambuildingů a wellbeing akcí',
    'Relaxační a dechová cvičení pro uvolnění napětí a zklidnění',
    'Pohybové a relaxační programy přizpůsobené potřebám konkrétního týmu',
  ],
  en: [
    'Regular corporate yoga classes at your workplace or online',
    'One-off classes as part of company days, team-building and wellbeing events',
    'Relaxation and breathing exercises to release tension and calm down',
    'Movement and relaxation programmes adapted to the needs of your team',
  ],
};

export const faq: Localized<readonly { question: string; answer: string }[]> = {
  cs: [
    {
      question: 'Kolik to stojí?',
      answer:
        'Každá spolupráce je jiná. Nejprve společně probereme vaše potřeby a očekávání, na jejichž základě vám připravím nabídku na míru. Úvodní firemní konzultace je zdarma.',
    },
    {
      question: 'Jak dlouho spolupráce trvá?',
      answer: 'Formu a rozsah navrhnu po úvodním rozhovoru. [Doplnit obvyklou délku spolupráce]',
    },
    {
      question: 'Pracujete i s malými firmami?',
      answer:
        'Ano, jsem HR partner pro malé i střední firmy, a to i tam, kde HR nemá nikdo na starosti. Podle potřeby zvolíme jednorázovou konzultaci, pravidelný mentoring nebo průběžné HR partnerství.',
    },
    { question: 'Kde působíte?', answer: 'Působím v Příbrami a okolí, Praze a Plzni.' },
    {
      question: 'Jde to i online?',
      answer: 'Ano, spolupracuji také online, takže se můžeme spojit odkudkoliv. Domluvíme se i v angličtině.',
    },
    {
      question: 'Jaké máte zkušenosti?',
      answer:
        'Několik let jsem vedla lidi a podílela se na rozvoji HR procesů a firemní kultury v ziskovém i neziskovém sektoru. Mám akreditovaný koučovací výcvik EMCC a za sebou více než 150 individuálních koučovacích sezení a desítky týmových setkání.',
    },
  ],
  en: [
    {
      question: 'How much does it cost?',
      answer:
        'Every collaboration is different. First we go through your needs and expectations together, and I then prepare an offer tailored to you. The initial consultation for companies is free.',
    },
    {
      question: 'How long does the collaboration take?',
      answer: 'I will suggest the form and scope after our initial conversation. [Add the usual length of collaboration]',
    },
    {
      question: 'Do you work with small companies too?',
      answer:
        'Yes, I am an HR partner for small and medium-sized companies, including those where nobody is in charge of HR. Depending on your needs, we can choose a one-off consultation, regular mentoring or an ongoing HR partnership.',
    },
    { question: 'Where do you work?', answer: 'I work in Příbram and the surrounding area, Prague and Pilsen.' },
    {
      question: 'Can we work online?',
      answer: 'Yes, I also work online, so we can connect from anywhere. We can work in English too.',
    },
    {
      question: 'What experience do you have?',
      answer:
        'For several years I managed people and helped develop HR processes and company culture in both the for-profit and non-profit sectors. I have EMCC-accredited coach training, more than 150 individual coaching sessions and dozens of team sessions behind me.',
    },
  ],
};
