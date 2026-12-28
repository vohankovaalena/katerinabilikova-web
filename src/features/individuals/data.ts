import type { Localized } from '@shared/i18n/locale';
import type { TitledText } from '@shared/types';

export const topics: Localized<readonly TitledText[]> = {
  cs: [
    { title: 'Kariérní změna', text: 'Ujasnit si další profesní směřování a možnosti uplatnění.' },
    { title: 'Poznání vlastního potenciálu', text: 'Objevit své silné stránky, schopnosti a talenty.' },
    { title: 'Pracovní nespokojenost', text: 'Najít příčiny a možnosti, jak situaci změnit.' },
    { title: 'Profesní sebevědomí', text: 'Získat větší jistotu ve vlastních schopnostech.' },
    { title: 'Návrat do práce', text: 'Zorientovat se po rodičovské nebo jiné životní pauze.' },
    { title: 'Další profesní růst', text: 'Připravit se na novou roli, větší odpovědnost nebo pracovní výzvy.' },
  ],
  en: [
    { title: 'Career change', text: 'Clarify your professional direction and where you could apply your skills.' },
    { title: 'Knowing your own potential', text: 'Discover your strengths, abilities and talents.' },
    { title: 'Dissatisfaction at work', text: 'Find the causes and the options for changing the situation.' },
    { title: 'Professional confidence', text: 'Become more certain of your own abilities.' },
    { title: 'Returning to work', text: 'Find your bearings after parental leave or another break.' },
    { title: 'Further professional growth', text: 'Prepare for a new role, more responsibility or challenges at work.' },
  ],
};

export const approaches: Localized<readonly TitledText[]> = {
  cs: [
    { title: 'Koučink', text: 'Společně hledáme vaše vlastní odpovědi, cíle a cestu k jejich naplnění.' },
    {
      title: 'Kariérní poradenství',
      text: 'Přidávám také své HR zkušenosti, praktické informace a konkrétní doporučení.',
    },
  ],
  en: [
    { title: 'Coaching', text: 'Together we look for your own answers, your goals and the way to reach them.' },
    {
      title: 'Career counselling',
      text: 'I also bring in my HR experience, practical information and specific recommendations.',
    },
  ],
};
