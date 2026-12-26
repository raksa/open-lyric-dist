import type { ScoreTextPoint } from '../OpenLyric/domain/score/score-edit-text-places.js';
import type { DrawnRows, DrawnTune } from './drawn-tune.js';
/**
 * What is drawn on a score besides its notes, rests and bar lines — words,
 * chord symbols, signs, curves, headings — and where in the tune each comes
 * from, for whoever has to tell what a point of the page means.
 */
/** What is written on a score besides its notes. */
export type ScoreSignKind = 'words' | 'chord' | 'annotation' | 'mark' | 'accidental' | 'tie' | 'slur' | 'crescendo' | 'diminuendo' | 'glissando' | 'tuplet' | 'title' | 'subtitle' | 'composer' | 'author' | 'rhythm' | 'order' | 'lines' | 'separator' | 'voice' | 'tempo' | 'label' | 'ending' | 'under' | 'number' | 'clef' | 'key' | 'time';
/** One of the things drawn besides the notes, and where it comes from. */
export interface ScoreDrawnSign {
    kind: ScoreSignKind;
    /**
     * Where in the tune it is written, or the note, rest or bar line it is drawn
     * at or begins at; `null` where the engraver does not say, and for a curve
     * that comes from the line before.
     */
    offset: number | null;
    /** Of a curve, the note it goes to; `null` where that is in a later line. */
    end?: number | null;
    /** A note under it, for one that only passes over a line of music. */
    under?: number | null;
    /** Of a tie or an accidental, its line or space, in steps above middle C. */
    step?: number;
    /** Of an accidental: that of a grace note. */
    isSmall?: boolean;
    /** Of a sign at a note: what the notation may call it. */
    names?: readonly string[];
    /** Of a text by a note, its side: `^`, `_`, `<`, `>`, `@`; empty for a chord. */
    side?: string;
    /** Where that text is, as one with a place of its own says it. */
    point?: ScoreTextPoint;
    /** Which line of several: of all that stand on one side, or are one text. */
    row?: number;
    /** Of what stands over or under the music, the letter of its field. */
    field?: string;
}
/**
 * Where in the tune it is written what the engraver has from `startChar` on: it
 * counts to a note what stands in front of it, be it blanks or the dash of a
 * dotted tie, as in `C2.-C2`.
 */
export declare function findDrawnPlace(tune: string, startChar: number): number;
/**
 * What the engraver draws a group for, from top to bottom, as the lines of the
 * tune they are: a line of music, or something between two of them; what stands
 * over the music is before the first, and what stands under it behind the last.
 * There is none for a line with nothing in it, such as the end of a page.
 */
export declare function listDrawnParts({ lines, topText, bottomText, }: DrawnTune): {
    line: number;
    rows?: DrawnRows;
}[];
/**
 * Tell apart what is drawn besides the notes. Asked before the drawing is cut
 * into its systems, while its elements still have the engraver's names.
 */
export declare function collectScoreSigns(drawn: DrawnTune, tune: string, drawing: SVGSVGElement): Map<Element, ScoreDrawnSign>;
