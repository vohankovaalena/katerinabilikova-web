import type { ServiceSlug } from '@shared/config/routes';
import type { ImageMetadata } from 'astro';

interface TitledText {
  title: string;
  text: string;
}

export interface ServicePhoto {
  photo: ImageMetadata;
  photoFocus: string;
  cardPhoto: ImageMetadata;
}

/** Texty služby v jednom jazyce. */
export interface ServiceContent {
  name: string;
  teaser: string;
  hero: {
    title: string;
    lead: string;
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

export interface Service extends ServiceContent, ServicePhoto {
  slug: ServiceSlug;
}
