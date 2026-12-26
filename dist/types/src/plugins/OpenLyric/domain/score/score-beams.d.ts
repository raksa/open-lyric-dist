import { type Fraction, type ScoreMeter } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** Whether a note of this length has a flag, and so can go under a beam. */
export declare function isBeamedScoreLength(length: Fraction): boolean;
/** How many beams a note of this length stands under: an eighth note under one. */
export declare function countScoreBeams(length: Fraction): number;
/** A note, or notes struck together, short enough for a beam. */
export declare function isBeamableScoreEvent(event: ScoreEvent): boolean;
/** The same, or a rest as short: a beam may pass over one. */
export declare function isShortScoreEvent(event: ScoreEvent): boolean;
/**
 * The stretches of a bar whose short notes go under one beam each, over and
 * over to its end: a quarter note, a dotted quarter in 6/8, the whole bar in
 * 3/8. An odd number of eighth notes has beats of two and one of three. Where
 * that one stands the signature may say, `(2+3)/8`. Else any order is right,
 * and the usual one comes first: three and two, or two, two and three.
 */
export declare function listScoreBeamGroups(meter: ScoreMeter | null): Fraction[][];
/** How far into a whole bar a time of an event's bar is: a short first bar ends one. */
export declare function getScoreTimeInBar(walk: ScoreWalk, { bar: number, voice, meter }: ScoreEvent, time: Fraction): Fraction;
/**
 * Which of the groups that follow one another over and over a time falls in,
 * counted from 0, and when that one ends.
 */
export declare function findScoreGroup(groups: readonly Fraction[], time: Fraction): {
    count: number;
    end: Fraction;
};
/**
 * The stretches the bar of an event is beamed in. Where more than one order of
 * them is right, it is the first that no beam of the bar runs across: what is
 * written as two and three stays so.
 */
export declare function getScoreBeamGroups(walk: ScoreWalk, event: ScoreEvent): Fraction[];
/**
 * Which beat of its bar a time falls in, counted from 0: the beat of `event`
 * itself, or of another `time` in its bar. The notes of a tuplet go under one
 * beam, however long it lasts, so that all are in the beat it begins in. A
 * tune may begin with a bar that is short; the beats of that one are counted
 * back from its end.
 */
export declare function getScoreBeat(walk: ScoreWalk, event: ScoreEvent, time?: Fraction): number;
/** What stands between two events that follow one another. */
export interface ScoreBeamGap {
    line: number;
    /** Where it is: `start` is `end` where nothing stands there. */
    start: number;
    end: number;
    text: string;
    /**
     * What stands there however close the two are: the `>` of a dotted pair, or
     * a dotted tie, which the second note comes right after.
     */
    sign: string;
    /** The room in front of the second one, `y`, as a beam goes over it. */
    room: string;
    /**
     * The blanks behind a chord symbol or a text that the second one begins
     * with, `A"C" F`: at each of them the engraver ends the beam as well.
     */
    blanks: readonly {
        start: number;
        end: number;
    }[];
}
/** Whether nothing parts the two events: their notes go under one beam. */
export declare function isScoreBeamGapClosed({ text, sign, room, blanks, }: ScoreBeamGap): boolean;
/**
 * What to write in the gap so that the two events go under one beam, or are
 * parted; `null` where they are already. For one beam, its `blanks` go, too.
 */
export declare function formatScoreBeamGap(gap: ScoreBeamGap, isBeamed: boolean): string | null;
/**
 * Room in front of a note, `y`, in a score whose `L:` is this one. The engraver
 * ends a beam at one as long as a quarter note, so it is written shorter there.
 */
export declare const formatScoreRoom: (unit: Fraction) => string;
/**
 * What separates two events that follow one another: white space, room in
 * front of the second one, or nothing where they are written together. `null`
 * where something else stands between them — a bar line, a field, the end of a
 * line.
 */
export declare function readScoreBeamGap(walk: ScoreWalk, left: ScoreEvent, right: ScoreEvent): ScoreBeamGap | null;
/** Two notes that one beam can join, and what separates them. */
export interface ScoreBeamLink {
    left: ScoreEvent;
    right: ScoreEvent;
    /** From the one to the other: several where there are rests between them. */
    gaps: ScoreBeamGap[];
}
/**
 * The places in a row of notes and rests where a beam can go on: from one short
 * note to the next, with nothing longer than short rests between them.
 */
export declare function listScoreBeamLinks(walk: ScoreWalk, row: readonly ScoreEvent[]): ScoreBeamLink[];
/** Whether the two notes are under one beam. */
export declare const isScoreBeamed: ({ gaps }: ScoreBeamLink) => boolean;
