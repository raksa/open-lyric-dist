import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreVoice, type ScoreWalk } from './score-walk.js';
/**
 * Where one bar of a voice ends and the next begins.
 *
 * Inside a line of music one bar line says all there is to say — `::`, `:|2`.
 * Where a line ends it is said in two halves: the bar line that closes the
 * line, and at the start of the next one what opens there, `|:` or `[1`. Some
 * write a plain `|` there as well. All of it is read here as one, so that an
 * edit changes what is said between two bars, however it is written.
 */
export interface ScoreBoundary {
    voice: ScoreVoice;
    /** The number of the bar after it. */
    number: number;
    /**
     * The bar line the bar in front ends with — for the first bar, the one in
     * front of its first note; `null` where there is none.
     */
    line: ScoreEvent | null;
    /** What else is written in front of the first note: `|:`, `[1`, `|`. */
    openings: ScoreEvent[];
    /** The first note or rest after it; `null` after the last bar. */
    first: ScoreEvent | null;
    /** The last thing written, where the tune ends without a bar line. */
    last: ScoreEvent | null;
}
/** What is said between two bars. */
export interface ScoreBoundaryMarks {
    /** What the bar in front ends with: `|`, `||`, `:|`; empty for nothing. */
    symbol: string;
    /** Whether a repeat starts here. */
    isStart: boolean;
    /** The ending that opens here, as it is written: `1`, `"last"`. */
    ending: string;
    /**
     * Whether the ending over the bar in front stops here, though the line is a
     * thin one, which it would go on over: `| [|]`.
     */
    endsEnding?: boolean;
}
/**
 * The last note, rest or bar line of a voice. A change behind it, in the line
 * or below it, is for the bar to come: what ends a bar goes in front of that.
 */
export declare function findLastWritten(walk: ScoreWalk, { events }: ScoreVoice): ScoreEvent | null;
/** The start of bar `number` of a voice; that of the bar after its last, too. */
export declare function findScoreBoundary(walk: ScoreWalk, voice: ScoreVoice, number: number): ScoreBoundary;
/**
 * Whether an ending comes to the end of a voice and has to be stopped there, or
 * else it would go on over the bars that are written behind. The first of
 * several is not done yet: its repeat sign is still to come, and what is
 * written on stands in front of that.
 */
export declare function isScoreEndingOpen(walk: ScoreWalk, voice: ScoreVoice): boolean;
/** Where a change is written that holds from a bar on. */
export interface ScoreChangePlace {
    voice: ScoreVoice;
    line: number;
    column: number;
    /** The fields written there already, from the last to the first. */
    fields: ScoreEvent[];
}
/**
 * Where a change of key, time or clef goes that holds from the bar behind a
 * boundary on: in front of its first note. Where a repeat or the number of an
 * ending begins the line, it goes in front of that: a line of the drawing
 * begins with its key, and only then with what opens there.
 */
export declare function findScoreChangePlace(walk: ScoreWalk, { voice, number, line, openings, first }: ScoreBoundary): ScoreChangePlace | null;
/**
 * Where something is written that stands over the note, or the rest, that
 * begins at a time of a bar: in front of it and, at the start of the bar,
 * where a change goes. `gap` is what follows it: nothing between notes that
 * are written together. `null` where no note of the first part begins then.
 */
export declare function findScorePlaceAt(walk: ScoreWalk, voice: ScoreVoice, { bar: number, time }: Pick<ScoreEvent, 'bar' | 'time'>): {
    line: number;
    column: number;
    gap: string;
} | null;
/** The boundary `number`, in every voice that reaches it. */
export declare const listScoreBoundaries: (walk: ScoreWalk, number: number) => ScoreBoundary[];
/** The half of a bar line that ends a bar: `:|` of `::`, `||` of `||:`. */
export declare function readScoreClosing(symbol: string): string;
/** The bar that begins at an event: its own; after a bar line, the next. */
export declare function findScoreBarFrom(walk: ScoreWalk, event: ScoreEvent): number;
/** The bar after the one an event stands in: after `Z4`, the fourth from it. */
export declare function findScoreBarAfter(walk: ScoreWalk, event: ScoreEvent): number;
/** What is said at a boundary, in both of its halves. */
export declare function readScoreBoundary({ line, openings, }: Pick<ScoreBoundary, 'line' | 'openings'>): ScoreBoundaryMarks;
/** Whether a repeat ends or starts at a boundary, or an ending opens there. */
export declare const isScoreBoundaryMarked: ({ symbol, isStart, ending, }: ScoreBoundaryMarks) => boolean;
/**
 * Whether a boundary says no more than that a bar ends. An ending goes on over
 * such a one, and over no other.
 */
export declare const isScoreBoundaryPlain: (marks: ScoreBoundaryMarks) => boolean;
/** A place in a voice: a bar of it, and how far into that bar. */
export interface ScoreBarPlace {
    bar: number;
    time: Fraction;
}
/**
 * What opens the ending a place of a voice is under: a bar line, `:|2`, or its
 * number by itself, `[1`, which may stand inside a bar. `null` where no ending
 * is over it: a repeat stops one, a heavier line does, and so does a line
 * nobody sees.
 */
export declare function findScoreEnding(walk: Pick<ScoreWalk, 'events'>, { events, bars }: ScoreVoice, { bar, time }: ScoreBarPlace): ScoreEvent | null;
/** The same for the end of a bar: the ending that comes to the boundary behind it. */
export declare function findScoreEndingBefore(walk: Pick<ScoreWalk, 'events'>, voice: ScoreVoice, number: number): ScoreEvent | null;
