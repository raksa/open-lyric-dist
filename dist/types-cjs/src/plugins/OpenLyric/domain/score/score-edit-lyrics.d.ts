import { type ScoreEdit } from './score-edit.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** Under a note: a syllable, a held one (`_`), or nothing. */
export interface ScoreSyllableText {
    /** As it reads; `_` for a syllable held on from the note before. */
    text: string;
    /** Whether the word goes on under the next note. */
    hasHyphen: boolean;
}
/**
 * The notes words are laid under that would stand below `line`: those of the
 * lines before it as well, where a `\` joins them.
 */
export declare function findScoreRowOver({ lines, defaults }: ScoreWalk, line: number): number[];
/** How many verses are written under a note. */
export declare function countScoreVerses(walk: ScoreWalk, at: number): number;
/**
 * The note that another is held on from: a tie leads to every pitch of it, so
 * that it is not struck again, and the word before is sung over it. `null` for a
 * note that is struck, if only in one of several.
 */
export declare function findScoreHeldFrom(walk: ScoreWalk, at: number): ScoreEvent | null;
/**
 * A syllable as it is written: what would end it or lead on from it stands
 * behind a backslash, which itself cannot be a sign of the words. A break
 * between words nobody sees would end it too, and is left out.
 */
export declare const escapeSyllable: (text: string) => string;
/** What a verse says under a note; `null` where it says nothing. */
export declare function readScoreSyllable(walk: ScoreWalk, at: number, verse: number): ScoreSyllableText | null;
/**
 * Write a syllable under a note, in the verse asked for — one after the last
 * verse there is begins a new one, and any between the two gets an empty line.
 * No text takes the syllable away; `_` holds the one before; `hasHyphen` says
 * the word goes on, also over what holds it: `A--men`.
 */
export declare function setScoreSyllable(walk: ScoreWalk, at: number, verse: number, text: string, hasHyphen?: boolean): ScoreEdit;
/** Whether the words of a verse go as far as a note: one they leave out has a `*`. */
export declare function isScoreNoteReached(walk: ScoreWalk, at: number, verse: number): boolean;
/** The notes behind one that a tie holds it on in, one after the other. */
export declare function listScoreHeldEnds(walk: ScoreWalk, at: number): number[];
/**
 * The score with the word at a note, once it is written there, held over the
 * held ends of that note, and the word before it over those of its own: those
 * in the same line of words that say nothing, and are free for the word of the
 * note `from`. Where the word was taken away, what held it goes as well.
 */
export declare function holdScoreSyllable(walk: ScoreWalk, at: number, verse: number, isFree: (index: number, from: number) => boolean): ScoreWalk;
/** The verses in which a note goes on with a word: the `ly` of `Ho-ly`. */
export declare const listScoreVersesLedOn: (walk: ScoreWalk, at: number) => number[];
/**
 * Let the word in front of a note go on under it: a hyphen that is typed where
 * nothing is written yet, as in `A - ma`. It leads over what holds that word,
 * and over a line end.
 */
export declare function leadScoreWordOn(walk: ScoreWalk, at: number, verse: number): ScoreEdit;
