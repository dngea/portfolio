import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { DEFAULT_LOCALE, type Locale } from "./config";

/*
 * English originals live in src/content/<collection>/<id>.md. A translation
 * is src/content/<collection>/<locale>/<id>.md and only carries the fields
 * that change, so it is merged over the original. Without one, the English
 * entry is used as is.
 */

const TRANSLATIONS = {
  projects: "projectsI18n",
  publications: "publicationsI18n",
  photography: "photographyI18n",
} as const;

type Base = keyof typeof TRANSLATIONS;
type Translation<C extends Base> = CollectionEntry<(typeof TRANSLATIONS)[C]>;

export type Localized<C extends Base> = CollectionEntry<C> & {
  /** The entry to pass to render(): the translation when it has a body. */
  source: CollectionEntry<C> | Translation<C>;
};

function merge<C extends Base>(
  entry: CollectionEntry<C>,
  translation: Translation<C> | undefined,
): Localized<C> {
  if (!translation) return { ...entry, source: entry };

  const hasBody = Boolean(translation.body?.trim());
  return {
    ...entry,
    data: { ...entry.data, ...translation.data },
    body: hasBody ? translation.body : entry.body,
    source: hasBody ? translation : entry,
  } as Localized<C>;
}

export async function getLocalizedCollection<C extends Base>(
  collection: C,
  locale: Locale,
): Promise<Localized<C>[]> {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  if (locale === DEFAULT_LOCALE) return entries.map((e) => merge(e, undefined));

  const translations = (await getCollection(
    TRANSLATIONS[collection],
    (t) => t.id.startsWith(`${locale}/`),
  )) as Translation<C>[];
  const byId = new Map(
    translations.map((t) => [t.id.slice(locale.length + 1), t]),
  );

  return entries.map((entry) => merge(entry, byId.get(entry.id)));
}

export async function getLocalizedEntry<C extends Base>(
  collection: C,
  id: string,
  locale: Locale,
): Promise<Localized<C> | undefined> {
  const entry = (await getEntry(collection, id)) as
    | CollectionEntry<C>
    | undefined;
  if (!entry) return undefined;
  if (locale === DEFAULT_LOCALE) return merge(entry, undefined);

  const translation = (await getEntry(
    TRANSLATIONS[collection],
    `${locale}/${id}`,
  )) as Translation<C> | undefined;
  return merge(entry, translation);
}
