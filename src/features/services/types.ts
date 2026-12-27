import type { ServiceSlug } from '@shared/config/routes';
import type { ImageMetadata } from 'astro';

interface TitledText {
  title: string;
  text: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  teaser: string;
  hero: {
    title: string;
    lead: string;
    photo: ImageMetadata;
    photoFocus: string;
  };
  situations: readonly TitledText[];
  intro: {
    title: string;
    paragraphs: readonly string[];
  };
  topics: readonly TitledText[];
  formats: {
    title: string;
    lead?: string;
    items: readonly { title: string; text?: string }[];
    note?: string;
  };
}
