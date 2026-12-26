import type { ScoreLine } from './score-lexer.js';
/** What one step of a `w:` line does. */
export interface ScoreSyllable {
    /**
     * `syllable` sits under the next note; `note` leaves a note without words;
     * `bar` moves to the next bar line.
     */
    type: 'syllable' | 'note' | 'bar';
    /** 0-based columns in the line. */
    start: number;
    end: number;
}
/** The notes and bar lines a `w:` line is laid under, in order. */
export type ScoreRowEvent = 'note' | 'rest' | 'bar';
/**
 * Songs in scripts that run their words together mark the breaks with a
 * zero-width space (Khmer, Thai, Lao …). In a `w:` line it moves to the next
 * note, as the space it stands for does; the engraver only knows the space.
 */
export declare function spaceScoreLyrics(text: string): string;
/** The remark a `w:` line ends with, `%` and all, or nothing. */
export declare const readScoreLyricsRemark: (line: string) => string;
/**
 * Where the words of a `w:` line end: at the `%` that begins a comment, at the
 * `\` that joins the next `w:` line to it, or at the end of the line.
 */
export declare function findScoreLyricsEnd(line: string): number;
/**
 * The `w:` line in which the words of the one at `index` go on, where that
 * ends with a `\`. `null` for one without the sign, and where it joins nothing:
 * at the end of the score, and in front of music or a field.
 */
export declare function findContinuedScoreLyrics(lines: readonly Pick<ScoreLine, 'kind' | 'text'>[], index: number): number | null;
/**
 * The words that several `w:` lines hold, each joined to the next by a `\`, as
 * one line of them. It parts where the lines do, at a line end.
 */
export declare const joinScoreLyricLines: (lines: readonly string[]) => string;
/** Where a column of {@link joinScoreLyricLines} is: which line it is in, and where. */
export declare function findInScoreLyricLines(lines: readonly string[], column: number): {
    index: number;
    column: number;
};
/** The same as one `w:` line, with the remarks of all of them behind the words. */
export declare const writeScoreLyricLines: (lines: readonly string[]) => string;
/**
 * The lines of {@link joinScoreLyricLines} again, once their words are those of
 * `text`. They are as many as before, and each keeps the remark behind it.
 */
export declare function partScoreLyricLines(text: string, lines: readonly string[]): string[];
/** Split a whole `w:` line into steps, the way the engraver reads it. */
export declare function parseScoreLyrics(line: string): ScoreSyllable[];
/**
 * A syllable as it reads: `~` is a blank inside it, `\-` a hyphen, and `\'e`
 * an é.
 */
export declare const unescapeSyllable: (text: string) => string;
/** Syllables of a `w:` line as they read, without the signs among them. */
export declare const readSyllables: (line: string, syllables: readonly ScoreSyllable[]) => string;
/**
 * Which step of a `w:` line each event of the row takes, by the place of the
 * event in the row; the steps after the last one taken find no note.
 */
export declare function layScoreLyrics(steps: readonly ScoreSyllable[], row: readonly ScoreRowEvent[]): Map<number, number>;
/**
 * A `w:` line without the `*` it ends with: a note that no words reach has
 * none as well.
 */
export declare function trimScoreLyrics(line: string): string;
/** The syllables of a `w:` line that find no note in the line above it. */
export declare function findUnsungSyllables(steps: readonly ScoreSyllable[], row: readonly ScoreRowEvent[]): ScoreSyllable[];
/**
 * The words of two lines of music as one: those of `lower` behind those of
 * `upper`, which stands under `row`. A note of that row without words gets a
 * `*`, or the words after it would slide under it; and words of `upper` that
 * found no note come behind all the others, or they would push those of
 * `lower`, which stands under `lowerRow`, on. The remarks of both stay, at the
 * end. `null` stands for a line without words, and for none at all.
 */
export declare function joinScoreLyrics(upper: string | null, row: readonly ScoreRowEvent[], lower: string | null, lowerRow: readonly ScoreRowEvent[]): string | null;
/**
 * A `w:` line in two: up to one of its steps, and from that on. `null` for one
 * that would say nothing. The second cannot begin with the `-` that holds a
 * word: it would hold nothing, and take no note. The word right in front of it
 * has the hyphen then.
 */
export declare function splitScoreLyrics(line: string, step: number): [head: string | null, tail: string | null];
/**
 * The `w:` lines of the verses, `null` for one that has no words here. Where
 * another verse follows such a one it is written as empty, or that other verse
 * would take its place.
 */
export declare const writeScoreVerses: (verses: readonly (string | null)[]) => string[];
/**
 * A `w:` line without some of its steps, by their number: what stands under
 * the notes after them moves up.
 */
export declare function cutScoreLyrics(line: string, gone: ReadonlySet<number>): string;
/** The steps of a `w:` line, as they are written: a hold is a `_` in each. */
export declare const readScoreLyricSteps: (line: string) => string[];
/**
 * A `w:` line that leaves the held ends of tied notes to the word before them:
 * where a word would come to stand under one, or the last word ends in front of
 * one, that one is held there, and the next word goes on to a note that is
 * struck. `held` has the held ends by their place in the row, and says of each
 * whether the note in front of it, or the end of the line above, is the one it
 * goes on from: of any other nothing is held, and the note gets a `*`. A word
 * that `stays` at such a place is not moved.
 */
export declare function holdScoreLyrics(line: string, row: readonly ScoreRowEvent[], held: ReadonlyMap<number, boolean>, stays?: (place: number, step: number) => boolean): string;
/**
 * A `w:` line without the signs under the held ends of tied notes that
 * {@link holdScoreLyrics} puts there by itself, and which of its steps each
 * event of the row takes all the same. A word that is held over other notes as
 * well keeps every sign of it; so does a line that would not say the same again.
 */
export declare function cutTiedScoreLyrics(line: string, row: readonly ScoreRowEvent[], held: ReadonlyMap<number, boolean>): {
    line: string;
    taken: ReadonlyMap<number, number>;
};
/** An event of the row once an edit is made, and whose words it keeps. */
export interface ScoreRowChange {
    kind: ScoreRowEvent;
    /**
     * The events of the row before the edit, by their place in it, that this
     * one stands for. The first of them with words gives them on.
     */
    from: readonly number[];
    /**
     * A note that is held on from the one before it, over a bar line: it has no
     * word of its own.
     */
    isHeld?: boolean;
}
/**
 * Write a `w:` line again for a row an edit has changed, so that every word
 * stays under its note: a note that went takes its syllable with it, a new
 * one in the middle of the words gets a `*`, or a `_` where a word is held over
 * it. The line comes back as it was where nothing under it moved.
 */
export declare function realignScoreLyrics(line: string, before: readonly ScoreRowEvent[], after: readonly ScoreRowChange[]): string;
