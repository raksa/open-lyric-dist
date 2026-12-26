import { type ScoreEdit, ScoreRewrite } from './score-edit.js';
import { type OpenedScore } from './score-edit-opened.js';
import { type ScoreMeter } from './score-time.js';
import { type ScoreBar, type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Rests of several bars: `Z4`, or `X4`, which is not drawn. Notes are written
 * into bars, so such a sign is written out as bars of rests before one of
 * them is written into, and bars of rests are gathered into a sign when that
 * is asked for.
 *
 * A sign stands in every voice or in none: the engraver sets it as wide as
 * one whole note, however many bars it is, so that music next to it in
 * another voice ends up under the wrong bars.
 */
/** Whether an event is a rest of whole bars: `Z4`, `X`. */
export declare const isScoreRestSign: ({ rest }: ScoreEvent) => boolean;
/** How many bars such a rest is. */
export declare function countScoreRestBars(walk: ScoreWalk, event: ScoreEvent): number;
/** Whether the engraver counts a sign in bars as long as those of this time. */
export declare const isCountedInMeter: (walk: ScoreWalk, meter: ScoreMeter | null) => boolean;
/** The body of a score as the engraver is to get it, and where its columns came from. */
export interface EngraverRests {
    lines: string[];
    /** By line: pairs of a column there and the column of the body it stands for. */
    shifts: Map<number, [column: number, sourceColumn: number][]>;
}
/**
 * The signs the engraver would set wrong, written out for it. It gives `Z4`
 * the room of one whole note, and four bars of the time the tune begins in:
 * right only where every voice has the same sign, before the time changes, and
 * with no second part (`&`) on its line to set by it. `null` where all is well.
 */
export declare function openRestsForEngraver(walk: ScoreWalk): EngraverRests | null;
/** Write rests of several bars out: `Z4` as four bars of rests, in every voice. */
export declare function writeOutScoreRests(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/** The score with these signs written out; `null` where there is none to write. */
export declare function openScoreRests(walk: ScoreWalk, signs: readonly number[]): OpenedScore | null;
/** The signs in the bars of these numbers, in any voice. */
export declare function findRestSignsIn(walk: ScoreWalk, numbers: readonly number[]): number[];
/** The signs, from bar `from` on, that some voice does not have in the same bars. */
export declare function findMixedRestSigns(walk: ScoreWalk, from?: number): number[];
/**
 * See to it that a bar line stands in front of bar `number` in every voice:
 * `Z4` becomes `Z | Z3` where the second of its bars is asked for. `null`
 * where one stands there already.
 */
export declare function partScoreRests(walk: ScoreWalk, number: number): OpenedScore | null;
/** Part a rest of several bars after the first `count`: `Z4` into `Z | Z3`. */
export declare function splitScoreRest(walk: ScoreWalk, at: number, count: number): ScoreEdit;
/** Make the sign a bar is written with `change` bars longer, or shorter. */
export declare function resizeRestSign(rewrite: ScoreRewrite, walk: ScoreWalk, { events }: ScoreBar, change: number): boolean;
/**
 * Write the empty bar `number` of every voice as a rest of `count` bars, `z8`
 * as `Z4`. Says whether it is: one sign has to stand for it in all of them.
 */
export declare function writeScoreRestSign(rewrite: ScoreRewrite, walk: ScoreWalk, number: number, count: number): boolean;
/**
 * Gather bars of rests into one sign, `z8 | z8 | z8` into `Z3`: the bars of
 * the chosen events, or the empty bars around the one bar chosen. Only where
 * every voice rests in them, as the sign stands in each.
 */
export declare function gatherScoreRests(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
