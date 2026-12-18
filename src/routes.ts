import { CASES } from "./data/cases";
import { ARTICLES } from "./data/articles";
import { localizePath } from "./i18n/helpers";
import type { Locale } from "./i18n/types";

export const STATIC_BASE_ROUTES = [
  "/",
  "/methodology",
  "/benchmarking",
  "/specialisations",
  "/data-foundation",
  "/case-studies",
  "/resources",
  "/expert-quiz",
  "/book-a-call",
  "/architect-feedback",
  "/contact",
  "/privacy",
  "/security",
] as const;

export function getAllBaseRoutes(): string[] {
  return [
    ...STATIC_BASE_ROUTES,
    ...CASES.map((c) => `/case-studies/${c.slug}`),
    ...ARTICLES.map((a) => `/articles/${a.slug}`),
  ];
}

export function getAllLocalizedRoutes(): Array<{ basePath: string; locale: Locale; path: string }> {
  const baseRoutes = getAllBaseRoutes();
  const out: Array<{ basePath: string; locale: Locale; path: string }> = [];
  for (const locale of ["en", "uk"] as const) {
    for (const basePath of baseRoutes) {
      out.push({ basePath, locale, path: localizePath(basePath, locale) });
    }
  }
  return out;
}
