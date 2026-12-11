export const LOCALES = ["en", "de", "es", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

/** Served at the root, without a prefix: /projects. The rest get one: /es/projects. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  pt: "Português",
};

/** BCP 47 tags for Intl formatting and hreflang. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en-GB",
  es: "es-ES",
  de: "de-AT",
  pt: "pt-PT",
};

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}

/**
 * Reads the [...lang] route param: undefined is English, "es" | "de" | "pt"
 * are themselves. Anything else, "en" included (it would duplicate the root),
 * returns null so the page can 404.
 */
export function localeFromParam(param: string | undefined): Locale | null {
  if (param === undefined) return DEFAULT_LOCALE;
  return isLocale(param) && param !== DEFAULT_LOCALE ? param : null;
}

/** The [...lang] param for each locale, for getStaticPaths. */
export function localeParam(locale: Locale): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

/** getStaticPaths for pages under [...lang] with no other params: one per locale. */
export function localeStaticPaths() {
  return LOCALES.map((locale) => ({ params: { lang: localeParam(locale) } }));
}

export function getLocale(url: URL | string): Locale {
  const pathname = typeof url === "string" ? url : url.pathname;
  const segment = pathname.split("/")[1];
  return isLocale(segment) && segment !== DEFAULT_LOCALE
    ? segment
    : DEFAULT_LOCALE;
}

/** "/es/projects/chroma" → "/projects/chroma" */
export function stripLocale(pathname: string): string {
  const [, segment, ...rest] = pathname.split("/");
  if (!isLocale(segment) || segment === DEFAULT_LOCALE) return pathname;
  return `/${rest.join("/")}`;
}

/**
 * Points an internal path at the given locale. External URLs, anchors and
 * files (/downloads/cv.pdf, /projects/demo.html) are returned untouched.
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;

  const [pathname, suffix = ""] = splitSuffix(path);
  if (/\.[a-z0-9]+$/i.test(pathname)) return path;

  const clean = stripLocale(pathname);
  if (locale === DEFAULT_LOCALE) return clean + suffix;
  return (clean === "/" ? `/${locale}` : `/${locale}${clean}`) + suffix;
}

function splitSuffix(path: string): [string, string?] {
  const index = path.search(/[?#]/);
  return index === -1 ? [path] : [path.slice(0, index), path.slice(index)];
}
