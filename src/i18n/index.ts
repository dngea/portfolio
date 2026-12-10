import en from "./ui/en.json";
import es from "./ui/es.json";
import de from "./ui/de.json";
import pt from "./ui/pt.json";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_TAGS,
  localizePath,
  stripLocale,
  type Locale,
} from "./config";

export * from "./config";

/** English is the source of truth: every other dictionary has its shape. */
export type UI = typeof en;

const DICTIONARIES: Record<Locale, UI> = { en, es, de, pt };

export function getUI(locale: Locale): UI {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

/** "June 2023" / "junio de 2023" / "Juni 2023" / "junho de 2023" */
export function formatMonthYear(date: Date, locale: Locale): string {
  return date.toLocaleDateString(LOCALE_TAGS[locale], {
    month: "long",
    year: "numeric",
  });
}

/** Rewrites internal href="/..." links inside an HTML string for the locale. */
export function localizeHtml(html: string, locale: Locale): string {
  return html.replace(
    /href="(\/[^"]*)"/g,
    (_, path: string) => `href="${localizePath(path, locale)}"`,
  );
}

/** The same page in every locale, for hreflang links and the switcher. */
export function getAlternates(pathname: string): Record<Locale, string> {
  const base = stripLocale(pathname);
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, localizePath(base, locale)]),
  ) as Record<Locale, string>;
}
