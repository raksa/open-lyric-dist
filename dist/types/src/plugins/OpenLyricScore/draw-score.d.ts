import type * as AbcjsNamespace from 'abcjs';
import { type ScoreDrawnSign } from './drawn-signs.js';
/**
 * Draws a tune as staves with `abcjs`: one `<svg>` per system, so that a page
 * break can fall between two of them. The engraver is loaded on first use.
 */
type Abcjs = typeof AbcjsNamespace;
export interface ScoreDrawingRequest {
    /** The tune, as the preview carries it (`data-ol-score-tune`). */
    tune: string;
    /** The room there is for it, in CSS pixels. */
    width: number;
    /** The size and face of the text around it, which its words are set in. */
    fontSize: number;
    fontFamily: string;
}
/** Somewhere of a fixed height to draw on, such as a slide. */
export interface ScorePage {
    /** In CSS pixels. */
    height: number;
    /** How many systems it is to hold; `0` for all there are. */
    systems: number;
}
/** One staff of one system, for whoever has to tell where on it a point is. */
export interface ScoreStaff {
    /** Which of {@link ScoreDrawing.systems} it is drawn in; `-1` for none. */
    system: number;
    /** Its top line, in the units of that system's `viewBox`. */
    top: number;
    /** How far a line is from the space next to it, in the same units. */
    step: number;
    /**
     * What its clef does to the notes: a note `n` steps above middle C sits
     * `n - clefOffset` steps above where middle C is under a treble clef, the
     * line below the staff. `0` for a treble clef, `-12` for a bass clef.
     */
    clefOffset: number;
    /** Whether it only rests, where another staff of that system does not. */
    isResting: boolean;
}
/** A small note drawn in front of a note. */
export interface ScoreGrace {
    /** Its accidental, where it has one, and its head. */
    elements: Element[];
    /** The left edge and the width of its head, in the units of the `viewBox`. */
    x: number;
    width: number;
    /** The line or space it is on, in steps above middle C. */
    step: number;
}
/** One of the heads of a note. */
export interface ScoreHead {
    /** It alone, without its stem and its accidental. */
    elements: Element[];
    /** Its left edge and its width, in the units of the `viewBox`. */
    x: number;
    width: number;
    /** The line or space it is on, in steps above middle C. */
    step: number;
}
export interface ScoreAnchor {
    element: Element;
    /** Where in the tune it is written. */
    offset: number;
    /** Which of {@link ScoreDrawing.staves} it stands on. */
    staff: number;
    /**
     * Its left edge and its width, in the units of its system's `viewBox`:
     * those of the note itself, without what is drawn in front of it.
     */
    x: number;
    width: number;
    /** Each of its notes: of two next to one another, one is moved aside. */
    heads: ScoreHead[];
    /**
     * Of a rest, how high its middle stands on the staff: in steps above where
     * middle C is under a treble clef. `null` for what is no rest.
     */
    restStep: number | null;
    /** The grace notes in front of it, in the order written. */
    graces: ScoreGrace[];
    /** The short lines its notes stand on above or below the staff. */
    ledgers: Element[];
    /**
     * The {@link ScoreStaff.clefOffset} in force where it stands: that of its
     * staff, until a clef is written inside the line.
     */
    clefOffset: number;
}
export interface ScoreDrawing {
    /** Top to bottom. Each fills the width it is given. */
    systems: SVGSVGElement[];
    /** The width they are set for, in CSS pixels. */
    width: number;
    /** Whether the lines of music are not the ones that were written. */
    isRebroken: boolean;
    /** Every note, rest and bar line, with its position in the tune. */
    anchors: ScoreAnchor[];
    /** Every staff, system by system, top to bottom. */
    staves: ScoreStaff[];
    /** What else can be told apart, in the order drawn. */
    signs: ReadonlyMap<Element, ScoreDrawnSign>;
}
export declare const SCORE_SYSTEM_CLASS = "ol-score__system";
/** On a system that begins a new page, where there are pages. */
export declare const SCORE_PAGE_CLASS = "ol-score__system--page";
export declare const SCORE_CHORD_CLASS = "ol-score__chord";
/**
 * The size the words are drawn at, in the drawing's own units: 12 points, in
 * which abcjs and {@link SCORE_TEXT_FONTS} count.
 */
export declare const WORD_SIZE = 16;
/** Whether {@link drawScore} can draw already. */
export declare function isEngraverLoaded(): boolean;
/** Load `abcjs`, once; a failed load is tried again on the next call. */
export declare function loadEngraver(): Promise<Abcjs>;
/** How wide a score is drawn: all the room, if not wider than is good to read. */
export declare function getDrawingWidth({ width, fontSize, }: Pick<ScoreDrawingRequest, 'width' | 'fontSize'>): number;
/**
 * Draw `tune` as wide as {@link getDrawingWidth} says. A line of music that
 * would have to be set too small is broken into shorter ones.
 *
 * Needs the engraver ({@link loadEngraver}), and the fonts it names: text is
 * measured as it is drawn.
 */
export declare function drawScore(request: ScoreDrawingRequest): ScoreDrawing;
/**
 * Like {@link drawScore}, for a page: the music is set smaller than asked
 * where the systems the page is to hold would not fit, rather than scaled down
 * as it stands, which would leave the width of the page unused.
 */
export declare function drawScoreOnPage(request: ScoreDrawingRequest, { height, systems }: ScorePage): ScoreDrawing;
export {};
