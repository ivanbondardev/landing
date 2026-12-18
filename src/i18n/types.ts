export type Locale = "en" | "uk";

export interface Localized<T = string> {
  en: T;
  uk: T;
}

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  type?: "website" | "article";
  publishedTime?: string;
  jsonLd?: Record<string, unknown>[];
}
