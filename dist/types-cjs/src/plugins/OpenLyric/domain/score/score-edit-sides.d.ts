import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Putting the words of a voice, its dynamics, its ornaments or its chord
 * symbols on the other side of its staff. It is written once, behind the first
 * `V:` that names the voice; a score with one voice need not name it.
 */
/** What of a voice can stand on either side, and what the notation calls it. */
declare const SIDED: {
    readonly words: readonly ["vocal"];
    /** `p`, `mf` … and the hairpins. */
    readonly dynamics: readonly ["volume", "dynamic"];
    readonly ornaments: readonly ["ornament"];
    readonly chords: readonly ["gchord"];
};
export type ScoreSided = keyof typeof SIDED;
/** Whether that stands above the staff where the music of a voice begins. */
export declare function isScoreAbove(walk: ScoreWalk, voice: string, what: ScoreSided): boolean;
/** Put one thing of a voice above its staff, or below it. */
export declare function setScoreAbove(walk: ScoreWalk, voice: string, what: ScoreSided, isAbove: boolean): ScoreEdit;
export {};
