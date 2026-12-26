import type { ScoreBarPlace } from './score-edit-held.js';
import { type ScoreEditRefused, ScoreRewrite } from './score-edit.js';
import { type Fraction, type ScoreMeter } from './score-time.js';
import { type ScoreBar, type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** A note or rest that bar lines fall into: how far into it, and where in its bar it begins. */
export interface ScorePartedNote {
    event: ScoreEvent;
    inside: Fraction[];
    position: Fraction;
}
/**
 * Write events anew in the pieces bar lines part them into. The two notes of
 * a dotted pair are given as two parts: each is then written with its own
 * length — `c>B` as `c3/2B/2` — for a `>` holds only inside one bar.
 */
export declare function writePartedNotes(rewrite: ScoreRewrite, walk: ScoreWalk, parts: readonly ScorePartedNote[], meter: ScoreMeter | null): boolean;
export declare const refuseTuplet: (notes: readonly ScoreEvent[]) => ScoreEditRefused;
/** Where a bar is cut, the same in every voice: so far into it, in order. */
export interface ScoreBarCut {
    bar: number;
    times: readonly Fraction[];
    /**
     * How much stands in front of the bar already once the line there goes: that
     * is where a note begins of which a cut makes two.
     */
    offset?: Fraction;
}
/** How long a bar lasts, and one of those a rest of several bars stands for. */
export declare const measureOneScoreBar: (bar: ScoreBar) => Fraction;
/** Whether bars can be cut like that, in every voice. */
export declare const canPartScoreBars: (walk: ScoreWalk, cuts: readonly ScoreBarCut[]) => boolean;
/** The same for the bars `numbers`, in every voice. */
export declare const fillScoreParts: (walk: ScoreWalk, numbers: readonly number[]) => ScoreWalk;
/**
 * Part bars: a bar line is written at each of `cuts`, in every voice and through
 * every part of it. A voice that has a line there already stays as it is.
 */
export declare function partScoreBars(walk: ScoreWalk, cuts: readonly ScoreBarCut[]): string[] | ScoreEditRefused;
/**
 * Part one bar like that, for good: a part that has nothing in one of the new
 * bars but rests nobody sees is not written there.
 */
export declare function cutScoreBar(walk: ScoreWalk, cut: ScoreBarCut): string[] | ScoreEditRefused;
/**
 * Join each of the bars `numbers` with the one after it — no bar with two
 * others — in every voice: the bar line between them goes, and a line of music
 * it ended takes the bar in. `gone` is where the lines stood.
 */
export declare function joinScoreBarPairs(written: ScoreWalk, numbers: readonly number[]): {
    lines: string[];
    gone: ScoreBarPlace[];
} | ScoreEditRefused;
/**
 * The score without the parts that have nothing in the bars `isBar` names but
 * rests nobody sees, with nothing written at them. One that has another part
 * with notes behind it stays: that is the third part of the next bar, too.
 */
export declare function dropSilentScoreParts(walk: ScoreWalk, isBar: (number: number, voice: string) => boolean): string[];
