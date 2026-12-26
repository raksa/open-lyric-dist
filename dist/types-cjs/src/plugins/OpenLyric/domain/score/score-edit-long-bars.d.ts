import { type ScoreEdit } from './score-edit.js';
import type { Fraction } from './score-time.js';
import { type ScoreBar, type ScoreWalk } from './score-walk.js';
/**
 * Where bar lines are missing in a bar, so far into it: at the end of each bar
 * of its time but the last. None where it does not end with one of them, too.
 */
export declare function findMissingScoreLines(walk: ScoreWalk, bar: ScoreBar): Fraction[];
/** Whether a bar can be parted into bars of its time, in every voice. */
export declare function canPartLongScoreBar(walk: ScoreWalk, bar: ScoreBar): boolean;
/**
 * Part a bar into bars of its time: a note a line falls into is written as two,
 * tied. Another voice that has its line there already stays as it is. The first
 * thing behind the first new line is selected.
 */
export declare function partLongScoreBar(walk: ScoreWalk, bar: ScoreBar): ScoreEdit;
