import type * as AbcjsNamespace from 'abcjs';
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
export interface ScoreDrawing {
    /** Top to bottom. Each fills the width it is given. */
    systems: SVGSVGElement[];
    /** The width they are set for, in CSS pixels. */
    width: number;
    /** Whether the lines of music are not the ones that were written. */
    isRebroken: boolean;
    /** Every note, rest and bar line, with its position in the tune. */
    anchors: {
        element: Element;
        offset: number;
    }[];
}
export declare const SCORE_SYSTEM_CLASS = "ol-score__system";
export declare const SCORE_CHORD_CLASS = "ol-score__chord";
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
