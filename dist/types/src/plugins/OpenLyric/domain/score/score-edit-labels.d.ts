import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * What the label says that an event stands under: the one at its note, or else
 * the nearest before it in the same bar. `null` where there is none.
 */
export declare function readScoreLabel(walk: ScoreWalk, at: number): string | null;
/**
 * Write another text into the label an event stands under, see
 * {@link readScoreLabel}, or a new one over its note where there is none. No
 * text takes the label away.
 */
export declare function setScoreLabel(walk: ScoreWalk, at: number, value: string): ScoreEdit;
