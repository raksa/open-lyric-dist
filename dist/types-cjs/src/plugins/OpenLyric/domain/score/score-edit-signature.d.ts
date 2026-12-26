import type { ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/**
 * The signature in force at an event, or at the top of the score: how many
 * semitones each letter is altered by, `C` first.
 */
export declare const readScoreSignature: (walk: ScoreWalk, at: number | null) => readonly number[];
/**
 * Write a signature where the key in force at an event is said, or would be: in
 * the change of key that is selected or stands inside the bar; for the whole
 * score in its first bar, and without an event; else in front of the bar. It
 * is written as a key that has these signs, and the ones no key has are added
 * to it. Every note keeps its sound. With `isStaffAlone`, the other staves keep
 * the key they are in.
 */
export declare function setScoreSignature(walk: ScoreWalk, at: number | null, signature: readonly number[], isStaffAlone?: boolean): ScoreEdit;
