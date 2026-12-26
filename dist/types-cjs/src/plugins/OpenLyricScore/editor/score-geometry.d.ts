import type { ScoreAnchor, ScoreStaff } from '../draw-score.js';
/**
 * Where things are on the drawn score, and what a point of the page means on
 * it: which system, which staff, which line or space, which note.
 *
 * A system is one picture, drawn in units of its own (`viewBox`) and scaled to
 * the width it is given. Staves and notes are known in those units
 * (`draw-score.ts`); the pointer comes in the pixels of the page.
 */
/** Where the picture of a system is on the page, and what of the drawing it shows. */
export interface ScoreSystemBox {
    left: number;
    top: number;
    width: number;
    height: number;
    /** Left, top, width and height, in the units of the drawing. */
    view: readonly [number, number, number, number];
}
/** A point in the units of the drawing, and the system it is in. */
export interface ScorePoint {
    system: number;
    x: number;
    y: number;
}
/** A head a point is on, or near to. */
export interface ScoreHeadNear {
    /** Which of the anchors it belongs to. */
    index: number;
    /** Its line or space, in steps above middle C. */
    step: number;
    /** Which of the grace notes in front of that note it is; `null` for none. */
    grace: number | null;
    /** How far the point is outside of it, in the units of the drawing. */
    away: number;
    /** How far the point is from its middle. */
    offCentre: number;
}
/** How many pixels of the page one unit of the drawing takes. */
export declare function getScoreScale({ width, view }: ScoreSystemBox): number;
/**
 * A point of the page in the units of the drawing: of the system it is on, or
 * of the one nearest above or below. `null` while nothing is laid out.
 */
export declare function toScorePoint(boxes: readonly ScoreSystemBox[], pageX: number, pageY: number): ScorePoint | null;
/**
 * How far a view is to be scrolled for something to be seen in it: as little as
 * is needed, and not at all for what is seen, or is all that is seen.
 */
export declare function getScoreScrollStep([from, to]: readonly [number, number], [start, end]: readonly [number, number]): number;
/** A point of the drawing on the page. */
export declare function toPagePoint(box: ScoreSystemBox, x: number, y: number): {
    x: number;
    y: number;
};
/** The line or space of a staff at a height, in steps above middle C. */
export declare function getStaffStep(staff: ScoreStaff, y: number): number;
/** How high on its staff a note is drawn that is `step` steps above middle C. */
export declare function getStaffY(staff: ScoreStaff, step: number): number;
/** The bottom line of a staff. */
export declare function getStaffBottom(staff: ScoreStaff): number;
/** The middle line of a staff, in steps above middle C: where a rest is drawn. */
export declare function getStaffMiddleStep(staff: ScoreStaff): number;
/**
 * The ledger lines a note needs that is drawn above or below a staff: each as
 * the step of the note that sits on it. None for a note on the staff.
 */
export declare function getLedgerSteps(staff: ScoreStaff, step: number): number[];
/**
 * The staff of a system a point belongs to: the nearest one, as far as its
 * ledger lines reach. `-1` for a point that is on no staff.
 */
export declare function findScoreStaff(staves: readonly ScoreStaff[], { system, y }: Pick<ScorePoint, 'system' | 'y'>): number;
/**
 * The heads a point is on, the nearest first: the whole of each, for the middle
 * of a half note is empty, and however far from its staff it stands. With
 * `reach`, those that are no farther from it than that.
 */
export declare function findScoreHeads(anchors: readonly ScoreAnchor[], staves: readonly ScoreStaff[], { system, x, y }: ScorePoint, { accepts, reach, }?: {
    accepts?: (index: number) => boolean;
    reach?: number;
}): ScoreHeadNear[];
/**
 * The note, rest or bar line of a staff nearest to `x`, among those
 * `accepts` lets through, and whether `x` is on it.
 */
export declare function findScoreAnchor(anchors: readonly ScoreAnchor[], staff: number, x: number, accepts?: (index: number) => boolean): {
    index: number;
    isHit: boolean;
} | null;
/** Which of the grace notes in front of a note `x` is on; `null` for none. */
export declare function findScoreGrace({ graces }: ScoreAnchor, x: number): number | null;
/** Whether `x` is on the note itself, or on a head of it that is moved aside. */
export declare function isOnAnchor(anchor: ScoreAnchor, x: number): boolean;
/**
 * Every note, rest and bar line of a staff that `x` is on: more than one
 * where voices share the staff, and sound together.
 */
export declare function findScoreAnchorsAt(anchors: readonly ScoreAnchor[], staff: number, x: number, accepts?: (index: number) => boolean): number[];
