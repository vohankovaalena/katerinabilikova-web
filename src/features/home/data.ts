import type { Localized } from '@shared/i18n/locale';
import type { TitledText } from '@shared/types';

export const highlights: Localized<readonly { value: string; label: string }[]> = {
  cs: [
    { value: '150+', label: 'individuálních koučovacích sezení' },
    { value: 'Desítky', label: 'týmových setkání' },
    { value: 'EMCC', label: 'akreditovaný koučovací výcvik' },
    { value: 'Praxe v HR', label: 've ziskovém i neziskovém sektoru' },
  ],
  en: [
    { value: '150+', label: 'individual coaching sessions' },
    { value: 'Dozens', label: 'of team sessions' },
    { value: 'EMCC', label: 'accredited coach training' },
    { value: 'HR experience', label: 'in for-profit and non-profit sectors' },
  ],
};

export const situations: Localized<readonly TitledText[]> = {
  cs: [
    { title: 'Všechno jde přes vás', text: 'Bez majitele se ve firmě nic nerozhodne a dovolená je jen na papíře.' },
    { title: 'Noví vedoucí tápou', text: 'Odborně jsou výborní, ale s lidmi si nevědí rady.' },
    { title: 'V týmu to skřípe', text: 'Napětí je cítit na každé poradě a nikdo ho neotevře.' },
    { title: 'HR je na všechno samo', text: 'Chybí někdo, s kým probrat složitá rozhodnutí.' },
  ],
  en: [
    { title: 'Everything goes through you', text: 'Nothing gets decided without the owner, and holidays exist only on paper.' },
    { title: 'New managers are struggling', text: 'They are excellent in their field but unsure how to handle people.' },
    { title: 'There is friction in the team', text: 'You can feel the tension in every meeting and nobody brings it up.' },
    { title: 'HR is on its own', text: 'There is no one to talk difficult decisions through with.' },
  ],
};
