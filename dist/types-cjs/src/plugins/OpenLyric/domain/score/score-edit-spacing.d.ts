import { type ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/** What parts a line of music from the one before it, by its `%%` line. */
declare const PARTINGS: {
    /** The next line of music begins a new page, where there are pages. */
    readonly page: "newpage";
    /** A short line in the middle. */
    readonly rule: "sep";
};
export type ScoreParting = keyof typeof PARTINGS;
/** Whether that parts the line of music an event is in from the one before. */
export declare const hasScoreParting: (walk: ScoreWalk, at: number, parting: ScoreParting) => boolean;
/** Part the line of music an event is in from the one before, or no longer. */
export declare function toggleScoreParting(walk: ScoreWalk, at: number, parting: ScoreParting): ScoreEdit;
/** The space added over the line of music an event is in, in points. */
export declare function readScoreSpaceOver(walk: ScoreWalk, at: number): number;
/** Add a step of space over the line of music an event is in, or take one off. */
export declare function changeScoreSpaceOver(walk: ScoreWalk, at: number, isMore: boolean): ScoreEdit;
/**
 * How far apart staves are kept at least, by the `%%` line that says so and
 * what the engraver does without it: words and chords between them may take
 * more. `lines` are the lines of music, `staves` those that sound together.
 */
declare const DISTANCES: {
    readonly lines: readonly ["staffsep", 46];
    readonly staves: readonly ["sysstaffsep", 36];
};
export type ScoreDistance = keyof typeof DISTANCES;
/** How far apart a score keeps its staves, in points. */
export declare function readScoreDistance(walk: ScoreWalk, distance: ScoreDistance): number;
/**
 * Keep the staves of a score a step further apart, or a step closer. The steps
 * are counted from the usual distance, so that they lead back to it.
 */
export declare function changeScoreDistance(walk: ScoreWalk, distance: ScoreDistance, isMore: boolean): ScoreEdit;
export {};
