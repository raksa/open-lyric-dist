import type { OpenLyricSearchContributionSpec } from '../../../editor/components/internal/types.js';
/**
 * How what is searched in the score editor fits what a thing is called: which
 * letters and signs count, and which of two names fits better.
 *
 * Capitals, accents and breaks nobody sees do not count, nor do a hyphen and
 * the dots of `cresc.` or `D.C.`. A word that is typed begins a word of a name:
 * `ear` is not in `clear`; and `ties` are looked for as `tie` as well. Scripts
 * that part no words have no beginnings: there it may stand anywhere, and so
 * may a sign.
 */
/** What a language has for searching in it. */
export type ScoreSearchLanguage = OpenLyricSearchContributionSpec;
/** What a thing is called. */
export interface ScoreNames {
    /** Its own names: in English, on its button, and as the page shows them. */
    own: readonly string[];
    /** The names of the group it stands in. */
    group: readonly string[];
    /** What the index has for it: a name each. */
    others: readonly string[];
    /** Further words that may be meant by it, and what there is in it. */
    words: readonly string[];
}
/** A word that is typed: a name has it, or all of what it means. */
interface ScoreSearchWord {
    text: string;
    /** It may stand anywhere in a name, not only where a word begins. */
    isAnywhere: boolean;
    /**
     * What is typed behind a single letter. That is a word of its own then: the
     * `E` of `E major` is not that of `Eb major`, nor that of `E flat major`.
     */
    next?: string;
    meanings: readonly (readonly ScoreSearchWord[])[];
}
export interface ScoreSearchQuery {
    /** All that is typed, or what it means: a name that is just that fits best. */
    texts: readonly string[];
    words: readonly ScoreSearchWord[];
}
/** A text as it is compared: small letters without accents. */
export declare function toPlainScoreText(text: string, { sameLetters }?: ScoreSearchLanguage): string;
/** Read what is typed in the search: no words where that is blank. */
export declare function readScoreSearch(typed: string, language?: ScoreSearchLanguage): ScoreSearchQuery;
/**
 * How well a thing fits what is searched, the best first: it is called just
 * that (`0`), or others call it so; its name begins with that, and then goes on
 * with another word, or with the same; it has that in its name; its group has;
 * all that is known of it has. What is in a group that is called just that goes
 * before what only begins so. `null` where it does not fit.
 */
export declare function rankScoreNames({ own, group, others, words }: ScoreNames, query: ScoreSearchQuery, language?: ScoreSearchLanguage): number | null;
export {};
