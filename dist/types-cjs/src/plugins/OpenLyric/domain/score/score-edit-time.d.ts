import { type ScoreEdit, ScoreRewrite } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** Whether an event is a rest by itself, with nothing written at it. */
export declare const isBareScoreRest: ({ kind, lock, start, coreStart, end, coreEnd, }: ScoreEvent) => boolean;
/**
 * Take events of one voice out of their lines, each with what is written in
 * front of it and belongs to it. Notes that were parted stay parted, and
 * notes that were joined through the ones that go stay joined: that is their
 * beam.
 */
export declare function cutScoreEvents(rewrite: ScoreRewrite, walk: ScoreWalk, events: readonly ScoreEvent[]): void;
/**
 * Take the time of the chosen notes and rests out of their bars: they go, and
 * what follows them in the bar moves up. In every other voice the same stretch
 * of the bar goes — a note or a rest that reaches into it gets shorter.
 *
 * A tuplet goes whole or not at all, and a bar keeps one note or rest: all of
 * its time is taken out by deleting the bar. A dotted pair is written out where
 * only one of its notes goes.
 */
export declare function removeScoreTime(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * Put time into a bar: a rest of `length` in front of the event `at` — at a
 * bar line, at the end of the bar it closes — and what follows moves on. The
 * other voices get the same rest at the same time of the bar; where a note
 * sounds through that time there, the rest comes after it.
 */
export declare function insertScoreTime(walk: ScoreWalk, at: number, length: Fraction): ScoreEdit;
/**
 * Whether the chosen notes and rests are every one of the bars they stand in,
 * in one part of each voice some of them are of: taking their time out is
 * taking those bars out.
 */
export declare function isWholeScoreBars(walk: ScoreWalk, targets: readonly number[]): boolean;
