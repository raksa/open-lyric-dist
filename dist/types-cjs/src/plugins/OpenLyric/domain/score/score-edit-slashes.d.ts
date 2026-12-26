import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Fill the bars of what is chosen with slashes, one for each beat, in the
 * voices and the parts it is of. The chord symbols, the texts and the dynamics
 * of a bar stay at their time; its notes go.
 */
export declare function fillScoreSlashes(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
