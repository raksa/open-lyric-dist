import { type LineChordSpan } from './section-chord-edit.js';
import { type ChordInsertStyle } from './section-chords.js';
import { listTapStarts, type SyllablePatterns } from './syllables.js';
/**
 * Where a chord can go in one line of a section, and what the line becomes.
 *
 * A place is counted in printed letters, not in columns of the source: the
 * chords stand between the letters, so one that is added, changed or taken out
 * leaves every place of the line where it was. A row of chords (`| G | D |`, or
 * `[G] [D]` in a part that is sung) has no letters; there a place is counted in
 * chords. The last place of a line is its end, in front of a `(2x)`.
 */
type ChordLine = {
    source: string;
    /** A row of chords, with nothing sung to it. */
    isRow: boolean;
    /** A row that has its chords in brackets, as over words, and no bars. */
    isBracketed: boolean;
    /** The printed letters; `''` for a row. */
    text: string;
    /** The column in `source` of each place. */
    columns: number[];
    chords: Array<LineChordSpan & {
        place: number;
    }>;
    end: number;
    /** How the languages on the page part a word into syllables. */
    syllablePatterns: SyllablePatterns;
};
type ChordLineEdit = {
    source: string;
    place: number;
};
/** A gap between stanzas and a comment take no chord. */
declare function takesChords(source: string): boolean;
declare function readChordLine(source: string, style: ChordInsertStyle, syllablePatterns?: SyllablePatterns): ChordLine;
/** The place of a column of the source; the end for all that is behind it. */
declare function findColumnPlace({ columns, end }: ChordLine, column: number): number;
/** The places a tap picks from: the words (`listTapStarts`), the chords, the end. */
declare function listChordPlaces(line: ChordLine, listStarts?: typeof listTapStarts): number[];
/** The word (or chord) that has the letter at `place`. */
declare function findChordPlace(line: ChordLine, place: number): number;
/** The chord at `place`; the last one where several stand on one letter. */
declare function getChordAt(line: ChordLine, place: number): (LineChordSpan & {
    place: number;
}) | null;
/** The word a chord at `place` stands over, up to the next word or chord. */
declare function getWordAt(line: ChordLine, place: number): string;
/** Put `chord` at `place`, in the stead of the one that is there. */
declare function putChordAt(line: ChordLine, place: number, chord: string): ChordLineEdit | null;
declare function removeChordAt(line: ChordLine, place: number): ChordLineEdit | null;
/**
 * One syllable back or on: from one word to the next it takes no more than
 * these. A chord that stands at `place` goes along, and the bar in front of it,
 * unless it would land on another one. `null` where there is nowhere to go.
 */
declare function moveChordAt(line: ChordLine, place: number, step: 1 | -1): ChordLineEdit | null;
export { findChordPlace, findColumnPlace, getChordAt, getWordAt, listChordPlaces, moveChordAt, putChordAt, readChordLine, removeChordAt, takesChords, type ChordLine, type ChordLineEdit, };
