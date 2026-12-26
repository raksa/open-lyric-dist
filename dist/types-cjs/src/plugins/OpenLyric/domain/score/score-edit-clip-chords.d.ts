import { type ScoreClipRow } from './score-edit-across.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Write the chord symbols of what was copied over the notes from `at` on, as
 * long after it as they stood after the start of the copy; those of the voices
 * below the first one, over the voices below this one. The chord symbols that
 * stood in that time go. All else stays, and `targets` are selected still.
 */
export declare function pasteScoreChords(walk: ScoreWalk, at: number, rows: readonly ScoreClipRow[], targets?: readonly number[]): ScoreEdit;
