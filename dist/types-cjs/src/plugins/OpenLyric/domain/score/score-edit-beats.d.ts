import { type ScoreDressKind } from './score-edit-dress.js';
import { type OpenedScore } from './score-edit-opened.js';
import { type ScoreEdit } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Writing on a beat that no note begins on. A chord symbol, a text or a
 * dynamic is written at a note or a rest, and under a long note there is none
 * for it: rests nobody sees carry it, in another part of the bar,
 * `"C"C8 & x4 "G"x4`. The note, its word and all that sounds stay as they are.
 */
/** A place to write on: so far into the bar that the event `at` is in. */
export interface ScoreBeat {
    at: number;
    onset: Fraction;
}
export interface ScoreBeatOptions {
    /** Whether a note or a rest between two beats is a place as well. */
    byNote?: boolean;
}
/**
 * Whether a rest is there to carry something to a beat, and no more: nothing
 * sounds in its part of the bar, and no rest of it is seen.
 */
export declare function isScoreBeatRest(walk: ScoreWalk, { voice, bar, part }: Pick<ScoreEvent, 'voice' | 'bar' | 'part'>): boolean;
/**
 * Whether something is written at a rest nobody sees, in a further part of a
 * bar: it stands on a beat there, over whatever sounds then.
 */
export declare const isScoreBeatCarrier: (walk: ScoreWalk, event: ScoreEvent) => boolean;
/**
 * The rests that carry something to a beat in the time of some notes and rests,
 * in whatever part: to whoever reads the score, that stands over them.
 */
export declare function listScoreBeatRests(walk: ScoreWalk, targets: readonly number[]): number[];
/**
 * The notes and rests among some that are something by themselves: not those of
 * a part that is there for what stands on its beats only. That goes with the
 * time it stands in. Where there are no others, all of them.
 */
export declare function leaveScoreBeatsOut(walk: ScoreWalk, events: readonly ScoreEvent[]): readonly ScoreEvent[];
/**
 * Take what stands over some notes and rests away, on the beats inside of them
 * as well: the `kinds` of things that are named. What is a note's own stays, and
 * so does a hairpin that goes on to others. A part of a bar that was there for
 * no more goes, too.
 */
export declare function stripScoreTime(walk: ScoreWalk, targets: readonly number[], kinds: ReadonlySet<ScoreDressKind>): OpenedScore;
/**
 * The beat after an event, or before it (`-1`), in its voice: the next that
 * the time signature counts, or the start of the next bar. `null` where the
 * voice ends.
 */
export declare function findScoreBeat(walk: ScoreWalk, at: number, direction: 1 | -1, options?: ScoreBeatOptions): ScoreBeat | null;
/**
 * Go to a place in the bar of an event, to write on it: the note or the rest
 * that begins there, in any part of the bar, or else a hidden rest, which is
 * put there. It goes again by {@link closeScoreBeat}.
 */
export declare function openScoreBeat(walk: ScoreWalk, at: number, onset: Fraction): ScoreEdit;
/** A part of a bar. */
type BarPart = Pick<ScoreEvent, 'voice' | 'bar' | 'part'>;
/**
 * Take the hidden rests that carry nothing out of some parts of bars, where
 * these have nothing else in them any more: with the last of them the part goes.
 * What was in one of these parts is not to be found again.
 */
export declare function tidyScoreRestParts(walk: ScoreWalk, parts: readonly BarPart[]): OpenedScore;
/**
 * Leave a beat that was gone to: where nothing is written on it, the hidden
 * rests that were put there go, and what sounds then is selected.
 */
export declare function closeScoreBeat(walk: ScoreWalk, at: number): ScoreEdit;
/**
 * Go to the next beat, or the one before: see {@link findScoreBeat} and
 * {@link openScoreBeat}. The beat it goes from is left as by
 * {@link closeScoreBeat}.
 */
export declare function stepScoreBeat(walk: ScoreWalk, at: number, direction: 1 | -1, options?: ScoreBeatOptions): ScoreEdit;
/**
 * What an edit leaves of the hidden rests that signs are written on: one that
 * has lost its own is no longer kept apart, and with the last of these all of
 * them go. What sounds then is selected in place of it. Rests that carried
 * nothing before the edit stay: they are the author's own.
 */
export declare function tidyScoreBeats<Edit extends ScoreEdit>(before: ScoreWalk, edit: Edit): Edit;
export {};
