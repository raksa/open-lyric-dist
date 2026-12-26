import { type ScoreEdit, ScoreRewrite } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreBar, type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Several parts in one bar: `C4 D4 & E8` is two voices on one staff for the
 * length of that bar. Each part has a rhythm, accidentals and ties of its own.
 * A part is written into where a note is put in it, filled with rests nobody
 * sees (`x`) where it is silent.
 */
/** The most parts a bar is written in: a staff holds no more that can be read. */
export declare const MOST_SCORE_PARTS = 4;
/** How many parts the bar of an event has. */
export declare function countScoreParts(walk: ScoreWalk, at: number): number;
/** Where something begins, or is to: so far into a part of a bar of a voice. */
export type ScoreSpot = Pick<ScoreEvent, 'voice' | 'bar' | 'part' | 'time'>;
/** What sounds in a part of a bar at such a time; `null` for nothing. */
export declare const findAtSpot: (walk: ScoreWalk, { voice, bar, part, time }: ScoreSpot) => number | null;
/** What a part has at the time an event begins; `null` for none. */
export declare function findInScorePart(walk: ScoreWalk, at: number, part: number): number | null;
/**
 * See to it that something begins at such a time, to write over: the bar gets
 * the part where it has none, and what sounds through that time ends there,
 * with rests in the place of what is left of it. `null` where it cannot be: in
 * the middle of a tuplet.
 */
export declare function openScoreSpot(walk: ScoreWalk, spot: ScoreSpot): {
    walk: ScoreWalk;
    at: number;
} | null;
/**
 * Make an edit at `at`, but in another part of its bar: the bar gets the part
 * where it has none, on one line of music. To whoever asked for it, it is one
 * edit.
 */
export declare function editInScorePart(walk: ScoreWalk, at: number, part: number, edit: (walk: ScoreWalk, at: number) => ScoreEdit): ScoreEdit;
/** A part of a bar that ends before the bar does. */
export interface ShortScorePart {
    /** Its first and its last note or rest. */
    first: ScoreEvent;
    last: ScoreEvent;
    bar: ScoreBar;
    /** What it lacks, and that as rests: seen in the first part, hidden in others. */
    missing: Fraction;
    rests: string;
}
/**
 * The parts that end before their bar does: `E4` in `C8 & E4`. The engraver
 * goes on with the next bar there, in the middle of this one.
 */
export declare function listShortScoreParts(walk: ScoreWalk): ShortScorePart[];
/**
 * Take parts of a bar out of it; one stays at least. The part after one that
 * goes takes its place. A change of key, length or time among the notes that
 * go is still read in front of all that comes behind it.
 */
export declare function cutScoreParts(rewrite: ScoreRewrite, walk: ScoreWalk, bar: ScoreBar, gone: ReadonlySet<number>): void;
/** Take the parts the chosen events are in out of their bars. */
export declare function removeScoreParts(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * Whether {@link swapScoreParts} exchanges the parts of other bars as well:
 * where a tie, a slur or a hairpin leads there.
 */
export declare function swapsOtherScoreBars(walk: ScoreWalk, targets: readonly number[]): boolean;
/**
 * Exchange the first two parts to be seen of the bars of the chosen events, as
 * they are written: what had its stems up has them down. A tie, a slur or a
 * hairpin that leads to other bars takes them along, which are selected then
 * as well, unless it `selectsOnly` the chosen events. A bar without the second
 * part has hidden rests instead: exchanged once more, these go again.
 */
export declare function swapScoreParts(walk: ScoreWalk, targets: readonly number[], { selectsOnly }?: {
    selectsOnly?: boolean;
}): ScoreEdit;
/** Hide the chosen rests — they still take their time — or show them again. */
export declare function toggleScoreRestsHidden(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
