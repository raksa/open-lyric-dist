import { type ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/** Whether the quarter notes among what is chosen have no stems. */
export declare function areScoreNotesStemless(walk: ScoreWalk, targets: readonly number[]): boolean;
/**
 * Take the stems off the chosen quarter notes, or give them stems again where
 * none of them has one. A note without a stem stands apart from the notes
 * beside it: written together, the engraver would put them under a beam.
 */
export declare function toggleScoreStems(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
