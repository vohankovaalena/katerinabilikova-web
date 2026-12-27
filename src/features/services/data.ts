import hrPhoto from '@assets/photos/hr.jpg';
import leadershipPhoto from '@assets/photos/leadership.jpg';
import teamsPhoto from '@assets/photos/teams.jpg';
import workshopsPhoto from '@assets/photos/workshops.jpg';
import hrCard from '@assets/photos/services/hr.webp';
import leadershipCard from '@assets/photos/services/leadership.webp';
import teamCard from '@assets/photos/services/team.webp';
import workshopsCard from '@assets/photos/services/workshops.webp';
import { serviceSlugs, type ServiceSlug } from '@shared/config/routes';
import type { Locale } from '@shared/i18n/locale';
import { contentCs } from './content-cs';
import { contentEn } from './content-en';
import type { Service, ServicePhoto } from './types';

const photos: Readonly<Record<ServiceSlug, ServicePhoto>> = {
  'rozvoj-vedoucich': { photo: leadershipPhoto, photoFocus: '70% 32%', cardPhoto: leadershipCard },
  'rozvoj-tymu': { photo: teamsPhoto, photoFocus: '62% 30%', cardPhoto: teamCard },
  workshopy: { photo: workshopsPhoto, photoFocus: '62% 24%', cardPhoto: workshopsCard },
  'hr-partnerstvi': { photo: hrPhoto, photoFocus: '55% 24%', cardPhoto: hrCard },
};

const content = { cs: contentCs, en: contentEn } as const;

export const getServices = (locale: Locale): readonly Service[] =>
  serviceSlugs.map((slug) => ({ slug, ...photos[slug], ...content[locale][slug] }));
