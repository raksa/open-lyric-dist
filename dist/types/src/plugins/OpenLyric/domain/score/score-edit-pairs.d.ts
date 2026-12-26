import { type OpenedScore } from './score-edit-opened.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * The score with the dotted pairs made even of which both notes are among
 * `events` and are to be as long as each other: `A>B` is `AB` then, in the time
 * the two had. So is `A3/2B/2`, where each is to have half of that. Every event
 * keeps its number.
 */
export declare function evenScorePairs(walk: ScoreWalk, events: readonly ScoreEvent[], lengthOf: (event: ScoreEvent) => Fraction): ScoreWalk;
/**
 * The score with the dotted pairs these events are in written out; `null`
 * where they are in none. A note of a tuplet keeps its place when another is
 * written there, so its pair is written out only where that is asked for.
 */
export declare function openScorePairs(walk: ScoreWalk, targets: readonly number[], isInTuplet?: boolean): OpenedScore | null;
