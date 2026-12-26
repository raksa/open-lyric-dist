import { type ScoreEdit } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/** Make the chosen notes `length` long: a quarter note, a dotted half. */
export declare const setScoreLengths: (walk: ScoreWalk, targets: readonly number[], length: Fraction) => ScoreEdit;
/** Make each of the chosen notes so many times as long: twice, or half. */
export declare function scaleScoreLengths(walk: ScoreWalk, targets: readonly number[], scale: Fraction): ScoreEdit;
/**
 * Give the chosen notes a dot, or `dots` of them; where all of them have as
 * many, take them away. A rest for a whole bar has none: it would run into
 * the next one. One note that is held over a bar line has it as the note it is,
 * or, where no note is as long, at the last it is written as; in its bar, it is
 * held for as long as it was.
 */
export declare function toggleScoreDots(walk: ScoreWalk, targets: readonly number[], dots?: number): ScoreEdit;
