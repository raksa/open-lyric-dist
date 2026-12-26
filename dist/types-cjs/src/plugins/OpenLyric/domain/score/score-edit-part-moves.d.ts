import { type ScoreEdit, type ScoreMeantNotes } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Move the chosen notes to another part of their bar, `0` being the first; of
 * notes struck together, `only` those that are meant. A note that is held over
 * a bar line goes as a whole. A second part they leave empty goes.
 */
export declare function moveScorePart(walk: ScoreWalk, targets: readonly number[], part: number, only?: ScoreMeantNotes): ScoreEdit;
