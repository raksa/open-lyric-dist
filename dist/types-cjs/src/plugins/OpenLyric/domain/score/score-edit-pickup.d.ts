import { type ScoreEdit } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/** How long the pickup is a score begins with; `null` where there is none. */
export declare const readScorePickup: (walk: ScoreWalk) => Fraction | null;
/**
 * The pickups to choose from in the time a score begins in, the shortest
 * first: every number of eighth notes that makes no whole bar — of sixteenth
 * notes in a time as short as 3/8. In a bar longer than a whole note, those of
 * its first beat, and whole beats. The one the score has is among them.
 */
export declare function listScorePickups(walk: ScoreWalk): Fraction[];
/**
 * Let a score begin with a pickup `length` long, or with a whole bar again for
 * `null`.
 *
 * Rests go from the first bar, those in front of its music first. Where notes
 * would have to go, a bar is put in front of them: a pickup of rests, to be
 * written over — which goes again where there is to be none. The bar becomes
 * whole with rests in front of its music; and the last bar of the score, that
 * may be short beside a pickup, is filled up as well.
 *
 * The note or rest `at` stays chosen, unless there is a new bar: then that is.
 */
export declare function setScorePickup(walk: ScoreWalk, length: Fraction | null, at?: number | null): ScoreEdit;
