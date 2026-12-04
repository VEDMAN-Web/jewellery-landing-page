export interface Review {
  name: string;
  business: string;
  city: string;
  text: string;
  /** Optional link to the reviewer's website. */
  siteUrl?: string;
}

/** Real customer reviews only. Leave empty until the owner supplies approved ones; the section hides itself. */
export const reviews: Review[] = [];
