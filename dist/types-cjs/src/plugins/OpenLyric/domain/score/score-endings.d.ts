import type { ScoreBar, ScoreWalk } from './score-walk.js';
/**
 * Endings, as they are played: a part that is repeated ends otherwise each
 * time. What stands in front of the first ending leads into every one of them,
 * and the end of one leads into none that is written behind it. And the numbers
 * of the bars, which go by them.
 */
/** So many times a part is repeated at most: a higher number is no time. */
export declare const MOST_SCORE_TIMES = 99;
/**
 * The times an ending is for, by the numbers in it as they are printed: `1`,
 * `1,3`, `1-3`, `1.2.`, `2nd time`. None where it is named in words alone.
 */
export declare function readScoreEndingTimes(ending?: string): number[];
/** A bar line, as far as the endings of a score go by it. */
export interface ScoreEndingLine {
    symbol?: string;
    ending?: string;
    /**
     * What stands there in the voice that all others go by, where this one says
     * something else: see {@link listScoreEndingLeads}.
     */
    lead?: readonly ScoreEndingLine[];
}
/** A bar line, and how far into its voice it stands, in whole notes. */
export interface PlacedScoreLine {
    time: number;
    line: ScoreEndingLine;
}
/**
 * What stands at the bar lines of each voice in the one that has the most
 * repeat signs and endings, where that is something else: the music goes round
 * and into the endings in all of them, as in the left hand of a piano that has
 * none written. Of several lines at one place, the first is given all that is
 * there and the others nothing.
 */
export declare function listScoreEndingLeads(voices: readonly (readonly PlacedScoreLine[])[]): (readonly ScoreEndingLine[] | undefined)[][];
/** Told of a bar line and what goes on up to it, says what goes on behind it. */
export type ScoreEndingGuide<T> = (bar: ScoreEndingLine, before: T) => T;
/**
 * Follow what goes on from bar to bar, such as a tie, over the endings of a
 * voice. The guide has to be told of every bar line of it, in order.
 */
export declare function createScoreEndingGuide<T>(): ScoreEndingGuide<T>;
/**
 * The bar a score begins with, where it is a pickup: one that a bar line ends
 * before it is full. `null` for a first bar like any other.
 */
export declare const findScorePickup: ({ voices }: ScoreWalk) => ScoreBar | null;
/**
 * The number of the first bar, where the score gives it none. In print a pickup
 * is not counted: the bar behind it is number 1.
 */
export declare const getScoreFirstNumber: (walk: ScoreWalk) => number;
/** What a bar line, or the number of an ending, is to the bars beside it. */
export interface ScoreCountedLine {
    /** Whether an ending begins at it. */
    opens: boolean;
    /** Whether an ending stops at it, if one is over the bar in front. */
    stops: boolean;
    /** Whether it ends a bar, if there is one in front. */
    divides: boolean;
}
/** Numbers the bars of a voice as it is told what is in them, in order. */
export interface ScoreBarCounter {
    /** Have the bar that comes next be this one: `%%setbarnb 12`. */
    set: (number: number) => void;
    /** Go over a bar line, and say whether a bar ended there. */
    pass: (line: ScoreCountedLine) => boolean;
    /** Go over a note, or a rest of so many bars, and say in which bar it is. */
    enter: (bars?: number) => number;
}
/**
 * Counts from `first` on. An ending that follows another one has the numbers of
 * that one, also where the line breaks between the two.
 */
export declare function createScoreBarCounter(first?: number): ScoreBarCounter;
