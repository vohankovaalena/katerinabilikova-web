import { localized } from '@shared/i18n/locale';
import { freeConsultationCta } from '@shared/i18n/texts';

export const texts = {
  aboutTeaser: localized({
    cs: {
      title: 'Pomohu vám rozsvítit žárovku',
      text: 'Věřím v lidi, jejich vnitřní sílu a schopnost nacházet vlastní řešení i v situacích, které se zpočátku zdají složité. Nečekejte ode mě hotová řešení. Budu stát po vašem boku a v pravou chvíli vám nabídnu i upřímný pohled.',
      more: 'Více o mně',
      alt: 'Katka Bíliková v pletené vestě se vzorem listů',
    },
    en: {
      title: 'I help you find your lightbulb moment',
      text: "I believe in people, their inner strength and their ability to find their own solutions, even in situations that seem complicated at first. Don't expect ready-made answers from me. But I will be in your corner, and when the time is right, I will give you an honest view too.",
      more: 'More about me',
      alt: 'Katka Bíliková in a knitted cardigan with a leaf pattern',
    },
  }),
  hero: localized({
    cs: {
      title: 'Lidé, kteří rostou. Firma, která nestojí jen na vás.',
      /** Smí obsahovat <strong>. */
      lead: '<strong>Pomáhám</strong> majitelům firem, manažerům a jejich týmům lépe spolupracovat, <strong>rozvíjet potenciál lidí a předávat odpovědnost</strong>. Pro jednotlivce nabízím <strong>koučink a podporu při hledání další profesní cesty</strong>. Osobně, online, česky i anglicky.',
      cta: freeConsultationCta.cs,
      companies: 'Co nabízím firmám',
    },
    en: {
      title: "People who grow. A company that doesn't rest on you alone.",
      lead: "<strong>I help</strong> business owners, managers and their teams work together better, <strong>develop people's potential and hand over responsibility</strong>. For individuals, I offer <strong>coaching and support in finding the next step in their career</strong>. In person, online, in Czech and English.",
      cta: freeConsultationCta.en,
      companies: 'What I offer companies',
    },
  }),
  highlights: localized({
    cs: { label: 'Zkušenosti v číslech' },
    en: { label: 'Experience in numbers' },
  }),
  individualsTeaser: localized({
    cs: {
      title: 'Hledáte svůj směr?',
      lead: 'Uvažujete o změně práce, hledáte nové profesní směřování nebo si jen potřebujete ujasnit, co dál? Nabízím individuální koučink a kariérní poradenství pro ty, kteří chtějí lépe poznat své silné stránky a najít nové možnosti.',
      cta: 'Pro jednotlivce',
      alt: 'Katka Bíliková se dívá z okna',
    },
    en: {
      title: 'Looking for your direction?',
      lead: 'Are you thinking about changing jobs, looking for a new professional direction, or just need to work out what comes next? I offer one-to-one coaching and career counselling for people who want to know their strengths better and find new possibilities.',
      cta: 'For individuals',
      alt: 'Katka Bíliková looking out of a window',
    },
  }),
  photoLogo: localized({
    cs: {
      floor: 'Koučka a HR partnerka Katka Bíliková sedí na podlaze a usmívá se',
      lookingUp: 'Katka Bíliková se dívá vzhůru',
      armchair: 'Katka Bíliková v křesle',
    },
    en: {
      floor: 'Coach and HR partner Katka Bíliková sitting on the floor, smiling',
      lookingUp: 'Katka Bíliková looking up',
      armchair: 'Katka Bíliková in an armchair',
    },
  }),
};
