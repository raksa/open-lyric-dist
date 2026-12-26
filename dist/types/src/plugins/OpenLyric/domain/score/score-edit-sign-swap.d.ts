import { type ScoreMark } from './score-edit-marks.js';
import { type ScoreSign } from './score-edit-signs.js';
import { type ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/** Whether two are one sign at a note, by any of the names there are for it. */
export declare const isSameScoreMark: (one: ScoreSign, other: ScoreSign) => boolean;
/**
 * Write another sign where one at a note stands: a mordent for a trill, among
 * whatever else is over the note. A note that has the other one already only
 * loses the first.
 */
export declare function replaceScoreMark(walk: ScoreWalk, { event: at, names }: Extract<ScoreSign, {
    type: 'mark';
}>, mark: ScoreMark): ScoreEdit;
