/**
 * What languages are called, for a reader who does not know `km-KH`. The names
 * come from the browser, so the core keeps no list of its own and favours no
 * language. Not every browser has them in every language (Chrome has none in
 * Khmer), so a language plugin can add them to its labels, under the English:
 * `'Khmer (Cambodia)': 'ខ្មែរ (កម្ពុជា)'`.
 */
type TranslateLabel = (label: string) => string;
interface LocaleChoice {
    localeTag: string;
    label: string;
    /** The other name of the language, and its tag. */
    note: string;
    /** What a search looks through, see {@link toSearchWords}. */
    search: string;
}
/**
 * The browser's name for a language in the words of `inLocale`, its own unless
 * given, and in English where the browser does not know those. A tag without a
 * name stands for itself.
 */
declare function getLocaleName(localeTag: string, inLocale?: string): string;
/** What the page calls a language: by its labels, else by its own name. */
declare function getLocaleLabel(localeTag: string, translateLabel?: TranslateLabel): string;
/**
 * Words a search can start with: small letters, without accents, invisible
 * word breaks and punctuation. `Français (Canada)` → ` francais canada`.
 */
declare function toSearchWords(text: string): string;
/**
 * Languages to choose from, in the order a reader looks for one: `ownLocales`
 * first, then those the labels have a name for, then the rest by name, with a
 * language's main country before its others (`en-US`, then `en-AU`).
 */
declare function listLocaleChoices(localeTags: readonly string[], ownLocales?: readonly string[], translateLabel?: TranslateLabel): LocaleChoice[];
export { getLocaleLabel, getLocaleName, listLocaleChoices, toSearchWords };
export type { LocaleChoice };
