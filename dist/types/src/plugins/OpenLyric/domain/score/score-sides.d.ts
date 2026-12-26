import { type ScoreLine } from './score-lexer.js';
import type { RewrittenScoreLine } from './score-rewrite.js';
/**
 * On which side of its staff a voice has its words, its dynamics, its
 * ornaments and its chord symbols: `%%vocal above`, or `[I:vocal above]` among
 * the notes. That is about the voice whose `V:` stands before it; in front of
 * every `V:` it is about all voices.
 *
 * The engraver knows of no voice there: to it, such a line holds for all that
 * is written after it. And once one of the five is set, it puts the others
 * where nobody asked for them. So a score that says anything of it is given to
 * the engraver with all five, wherever one of them changes with the voice.
 */
export declare const SCORE_SIDES: readonly ["vocal", "volume", "dynamic", "ornament", "gchord"];
export type ScoreSideName = (typeof SCORE_SIDES)[number];
/** `auto` is where the engraver puts it. */
type ScoreSide = 'above' | 'below' | 'hidden' | 'auto';
type ScoreSides = Record<ScoreSideName, ScoreSide>;
/** One thing a score says of a side. */
export interface ScoreSideLine {
    /** The voice it is about; empty for all of them. */
    voice: string;
    name: ScoreSideName;
    side: ScoreSide;
    line: number;
    /** Its columns, for one among the notes; of a line of its own, all of it. */
    start: number;
    end: number;
}
/** What a score says of the sides, in order, and where it has words. */
export interface ScoreSideLines {
    said: readonly ScoreSideLine[];
    /** The lines of music of each voice: the first of all are drawn together. */
    music: ReadonlyMap<string, readonly number[]>;
    /** By voice, which of its lines of music is the first with words, from 1. */
    sung: ReadonlyMap<string, number>;
}
/** Whether a line of its own says a side. */
export declare const isScoreSideLine: ({ kind, field, text }: ScoreLine) => boolean;
export declare function readScoreSideLines(lines: readonly ScoreLine[]): ScoreSideLines;
/**
 * The side of everything of a voice in front of a place: where the engraver
 * puts it, but for what is said. Dynamics are kept away from words, from the
 * first line on that has any. Ornaments are above the staff, those of a second
 * part and of a voice under another one below it: `auto` leaves it at that.
 */
export declare function getScoreSides(lines: ScoreSideLines, voice: string, line: number, column: number): ScoreSides;
export interface PlacedScoreSides {
    /** The lines of the tune, with what is said among the notes. */
    lines: readonly RewrittenScoreLine[];
    /** By the line of music it is written in front of. */
    before: ReadonlyMap<number, readonly string[]>;
}
/** Say the sides of each voice the way the engraver has to be told. */
export declare function placeScoreSides(written: readonly RewrittenScoreLine[]): PlacedScoreSides;
export {};
