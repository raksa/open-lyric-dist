import { type ChordInsertStyle } from './section-chords.js';
import { type SyllablePatterns } from './syllables.js';
/**
 * The words of a line without its chords, and the chords back on them.
 *
 * Whoever corrects a word need not look for it between brackets, and cannot
 * break one. A chord, with the bar in front of it, stays before its letter:
 *
 * - Where words were written anew, it goes by syllables, as from one verse to
 *   another (`followSyllables`).
 * - Where words were taken out, those that are left are still sung on the same
 *   chords: the last one goes on to the next word, unless that has its own.
 * - A chord that was typed, `[G]`, counts instead of the one at its place, and
 *   instead of all those of the words it was typed with.
 * - `(2x)` is no word: a chord behind the last one stays in front of it.
 */
interface Mark {
    /** The chord as it is written, with its bar: `|[G]`. */
    token: string;
    /** The offset in the words of what it stands before. */
    place: number;
}
interface LineWords {
    source: string;
    words: string;
    marks: Mark[];
}
/**
 * What the field of a line shows. A row of chords and a comment have no words
 * for them to stand on, and are shown as they are.
 */
declare function readLineWords(source: string, style: ChordInsertStyle): LineWords;
/**
 * The line with the words in its field as they are now, in one text or more
 * lines, and where in it a place of the field is.
 */
declare function writeLineWords(line: LineWords, typed: string, patterns?: SyllablePatterns): {
    text: string;
    findColumn: (offset: number) => number;
};
/** Where in the words the column of the line is that they were taken from. */
declare function findWordsOffset({ marks }: LineWords, column: number): number;
export { findWordsOffset, readLineWords, writeLineWords, type LineWords };
