import { useLocation } from "react-router-dom";
import type { Locale, Localized } from "./types";

export function detectLocale(pathname: string): Locale {
  return pathname === "/ua" || pathname.startsWith("/ua/") ? "uk" : "en";
}

export function stripLocalePrefix(pathname: string): string {
  let out = pathname || "/";
  if (out === "/ua" || out === "/ua/") return "/";
  if (out.startsWith("/ua/")) out = out.slice(3);
  if (out.length > 1 && out.endsWith("/")) out = out.slice(0, -1);
  return out || "/";
}

export function localizePath(basePath: string, locale: Locale): string {
  const normalized = basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (locale === "en") return normalized;
  if (normalized === "/") return "/ua";
  return `/ua${normalized}`;
}

export function switchLocalePath(pathname: string, search: string, targetLocale: Locale): string {
  const base = stripLocalePrefix(pathname);
  return `${localizePath(base, targetLocale)}${search}`;
}

export function pick<T>(val: Localized<T>, locale: Locale): T {
  return val[locale];
}

export function useLocale(): {
  locale: Locale;
  basePath: string;
  to: (path: string) => string;
  otherLocale: Locale;
  switchToOther: string;
} {
  const { pathname, search } = useLocation();
  const locale = detectLocale(pathname);
  const basePath = stripLocalePrefix(pathname);
  const otherLocale: Locale = locale === "en" ? "uk" : "en";
  return {
    locale,
    basePath,
    to: (path: string) => localizePath(path, locale),
    otherLocale,
    switchToOther: switchLocalePath(pathname, search, otherLocale),
  };
}
