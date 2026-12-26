import { type ScoreProblem } from './score-check.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/** Whether `fixScoreProblem` has an answer to a problem of the score. */
export declare function canFixScoreProblem(walk: ScoreWalk, problem: ScoreProblem): boolean;
/**
 * Put one of the problems right that `findScoreProblems` has with a score, by
 * its place among them. A sign, a character or a line that says nothing goes,
 * and with it every other one in the score; one that may have been meant as
 * something, as the `m7` of a chord symbol without its quotes, only with those
 * like it. The signs of an `s:` line, and of all others, go in front of their
 * notes. The note it stood at is selected; where the lines of the voices are
 * put right, what is `selected` stays so. A bar that is too short is filled up
 * with rests, in the voice it is of, and the first of them is selected. One that
 * is as long as several bars of its time is parted into them, in every voice that
 * has no line there, and the first note behind the first new line is selected.
 */
export declare function fixScoreProblem(walk: ScoreWalk, index: number, selected?: readonly number[]): ScoreEdit;
