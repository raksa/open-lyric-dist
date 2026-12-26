import type { ChordInsertStyle } from './section-chords.js';
/**
 * One line of a section made two, and two made one.
 *
 * What stands on a word goes with it: its chords, a bar, an opening quotation
 * mark. A row of chords is parted at a bar, which both rows need then. A
 * translation keeps its indent and a comment its slashes, on both sides.
 */
type LineBreak = {
    /** What the second line begins with: a word, or a chord of a row. */
    word: string;
    lines: [string, string];
};
/**
 * Where the line breaks for a second one that begins with the word (or the bar)
 * the cursor is in or at; `null` where that is what the line begins with.
 */
declare function findLineBreak(source: string, column: number, style: ChordInsertStyle): LineBreak | null;
/**
 * What a new line is for a cursor at `offset` of the words in a field: where to
 * break, or the side an empty line goes to when there is nothing to part. A
 * finger points at the word that is to begin it, and leaves the cursor behind
 * that word; put there by a mouse or a key, the next one begins it.
 */
declare function findNewLinePlace(words: string, offset: number, isPointedAt: boolean): number | 'above' | 'below';
/** The lines there are with a break at the very cursor; a row still has bars. */
declare function breakLineAt(source: string, column: number, style: ChordInsertStyle): [string, string] | null;
/**
 * Two lines as one, and the column where the second goes on; `null` for two
 * that do not go together, such as a lyric and its translation.
 */
declare function joinLines(above: string, line: string, style: ChordInsertStyle): {
    text: string;
    column: number;
} | null;
export { breakLineAt, findLineBreak, findNewLinePlace, joinLines, type LineBreak, };
