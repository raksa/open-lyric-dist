import { type Fraction, type ScoreMeter } from './score-time.js';
import type { ScoreBar } from './score-walk.js';
/**
 * The time as the next bar has it, behind one that lasts `length`: `bar` says
 * how long a bar is of the time after the one that is as long. A bar as long as
 * none of them had the time whose turn it was.
 */
export declare function passScoreTurn(meter: ScoreMeter, length: Fraction): ScoreMeter;
/**
 * Where each of the bars ends that something `length` long is made of, one after
 * the other: `meter` is the time as the first of them has it. `null` where it
 * does not end together with one.
 */
export declare function listScoreBarEnds(meter: ScoreMeter | null, length: Fraction): Fraction[] | null;
/**
 * The time as a new bar has it that comes to stand behind the first `count` of
 * `bars`, the bars of a voice: the first of those that take turns at the
 * beginning, where the time begins; a pickup is in front of that.
 */
export declare function turnScoreMeter(meter: ScoreMeter | null, bars: readonly ScoreBar[], count?: number): ScoreMeter | null;
