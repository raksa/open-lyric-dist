import { type Fraction, type ScoreMeter } from './score-time.js';
import type { ScoreEvent, ScoreVoice, ScoreWalk } from './score-walk.js';
/**
 * A voice that ends before another one does. What is written on at its end
 * comes to stand beside bars that are there already, and is written as they
 * are: as long, in their time and key, with their bar lines, and in the lines
 * they are in — the lines of the voices are drawn together, and played so.
 */
/** How the bar after the last one of a voice is written in another voice. */
export interface ScoreBarBeside {
    /** Its time, and how long it is where its time does not say. */
    meter: ScoreMeter | null;
    length: Fraction | null;
    /** What it begins with: a change of time or key, a repeat, an ending. */
    front: string;
    /** The bar line in front of it, and what the one behind it ends it with. */
    line: string;
    close: string;
    /** Whether the one in front says more than the voice that ends there does. */
    isLineNew: boolean;
    /** Whether a line of the drawing begins with it. */
    isInNextLine: boolean;
}
/**
 * How long a bar is of a voice that ends before another one, by that other
 * one: where a repeat parts the bar in two, or the score has no time. `null`
 * where its time says it.
 */
export declare function readScoreLengthBeside(walk: ScoreWalk, voice: ScoreVoice, number: number): Fraction | null;
/**
 * How the next bar of a voice is to be written, whose last event is `last`:
 * like the one another voice has there. `null` where none goes on so far.
 */
export declare function readScoreBarBeside(walk: ScoreWalk, voice: ScoreVoice, last: ScoreEvent): ScoreBarBeside | null;
