import type { ScoreAnchor, ScoreHead, ScoreStaff } from '../draw-score.js';
/**
 * The ground behind what is selected on the paper: it tells a note, a rest, a
 * bar line or a word from its neighbours without its colour.
 */
/** A place on a system, in the units it is drawn in. */
export interface ScoreRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}
/**
 * On what lies behind the selected things: `one` for notes that are meant
 * without the others of their chord.
 */
export declare const SCORE_GROUND_ATTRIBUTE = "data-ol-score-ground";
export type ScoreGroundKind = 'all' | 'one';
/**
 * The place a note, a rest or a bar line takes on its staff: of notes that is
 * the one of their heads, or of those that are given.
 */
export declare function getScoreAnchorRect({ x, width, heads, clefOffset, restStep }: ScoreAnchor, staff: ScoreStaff, meant?: readonly ScoreHead[]): ScoreRect;
/** The ground behind a place, as a piece of the `d` of a `<path>`. */
export declare function drawScoreGround({ left, top, right, bottom, }: ScoreRect): string;
/** Lay the grounds of a system, one shape for all of them, under all its ink. */
export declare function layScoreGround(system: SVGSVGElement, kind: ScoreGroundKind, shape: string): Element;
