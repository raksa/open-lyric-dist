import { type ScoreRewrite } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreBar, type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** Whether two bars, or what is to be two, can be written part by part. */
export declare const areScoreBarsOnOneLine: (walk: ScoreWalk, bars: readonly ScoreBar[]) => boolean;
/**
 * Write bar lines into a bar with several parts, at `times` of it: what each
 * part has behind one of them goes with the others' into the new bar.
 */
export declare function splitScoreParts(rewrite: ScoreRewrite, walk: ScoreWalk, bar: ScoreBar, times: readonly Fraction[]): void;
/**
 * Let the notes of the bars `numbers` sound as they do in `walk`, where one of
 * them has several parts. A change of key between two bars stands in the first
 * part of one, and holds for the parts that are written behind it.
 */
export declare const keepScorePartSound: (walk: ScoreWalk, lines: string[], numbers: readonly number[]) => string[];
/** Take the line out between two bars, where one of them has several parts. */
export declare function joinScoreParts(rewrite: ScoreRewrite, walk: ScoreWalk, bar: ScoreBar, next: ScoreBar, close: ScoreEvent): void;
