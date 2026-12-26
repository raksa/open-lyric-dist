/**
 * Where the letters, words and syllables of a line start: what a tap picks out
 * for a chord, and what carries the chords from one verse to another.
 *
 * Syllables are read from the spelling and not looked up, so now and then a
 * word has one too many or too few (“create”).
 *
 * - A language that a plugin brings: what its `syllablePattern` matches.
 * - Latin letters: one for each group of vowels, less the silent `e` of English.
 * - Chinese, Japanese, Korean: one for each letter.
 * - Any other script: one for each word.
 */
/** Each matches one syllable after another in a word of its language. */
type SyllablePatterns = readonly RegExp[];
/** A text, or the letters `start` to `end` of it. */
type Passage = {
    text: string;
    start?: number;
    end?: number;
};
/** Whether a letter starts at `index` — not a mark on one, nor a space. */
declare function startsLetter(text: string, index: number): boolean;
/**
 * The end of the letter that `index` is in the middle of: after its marks, and
 * after the letter joined below it (`ម្ច`). A cursor in between tears them
 * apart. Anywhere else it is `index` itself.
 */
declare function findLetterEnd(text: string, index: number): number;
/**
 * Where each word starts. Some languages are written without spaces between
 * them, so it takes the browser's dictionary to tell.
 */
declare function listWordStarts(text: string): number[];
/** The end of the word that `offset` is in the middle of; else `offset`. */
declare function findWordEnd(text: string, offset: number): number;
/**
 * Whether words follow each other without a space, as in Khmer, Thai or
 * Chinese: a space then parts phrases.
 */
declare function hasUnspacedWords(text: string): boolean;
declare function listSyllableStarts(text: string, patterns?: SyllablePatterns): number[];
/** What a tap means: a word, or a syllable in a language with a pattern. */
declare function listTapStarts(text: string, patterns?: SyllablePatterns): number[];
/**
 * What finds the letter of one passage that is sung where another has the one
 * at `place`: the same syllable, counted from the nearer end of the phrase, or
 * of the passage if the two have not as many phrases. To be asked in the order
 * of the letters, so that two chords do not go on one syllable.
 */
declare function followSyllables(from: Passage, to: Passage, patterns?: SyllablePatterns): (place: number) => number | undefined;
export { findLetterEnd, followSyllables, hasUnspacedWords, listSyllableStarts, findWordEnd, listTapStarts, listWordStarts, startsLetter, type SyllablePatterns, };
