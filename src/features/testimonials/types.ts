export interface Testimonial {
  author: string;
  role: string;
  /** Celá reference po odstavcích. */
  paragraphs: readonly string[];
  /** Krátký úryvek pro ostatní stránky. */
  excerpt: string;
}
