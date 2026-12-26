import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Over which bars a score writes their numbers: 1 for every bar, 5 for every
 * fifth, 0 for the first bar of each line of music. `null` for none of them.
 */
export declare function readScoreBarNumbers(walk: ScoreWalk): number | null;
/** Write the numbers of the bars: see {@link readScoreBarNumbers}. */
export declare const setScoreBarNumbers: (walk: ScoreWalk, every: number | null) => ScoreEdit;
/**
 * The number the first bar is given, for a score that goes on from another
 * one. Where it is given none, 0 for a pickup and else `null`: it is 1 then.
 */
export declare function readScoreFirstBar(walk: ScoreWalk): number | null;
/** Give the first bar a number, or with `null` none of its own. */
export declare const setScoreFirstBar: (walk: ScoreWalk, number: number | null) => ScoreEdit;
/**
 * The number of every bar, as they are printed: 0 for a pickup, which is not
 * counted, and for an ending that follows another one the numbers of that one.
 */
export declare function listScoreBarNumbers(walk: ScoreWalk): number[];
/**
 * What a bar is called, by its place among those of a voice: its number, or
 * `null` for a pickup that has none. Behind the last bar of the first voice it
 * is counted on.
 */
export declare function readScoreBarNumber(walk: ScoreWalk, bar: number): number | null;
/** How a score may look, by the `%%` line that makes it so. */
declare const LOOKS: {
    /** The labels over the bars stand in boxes. */
    readonly 'boxed-labels': readonly ["partsbox", "1"];
    /** The tempo is for the player only. */
    readonly 'hidden-tempo': readonly ["printtempo", "0"];
    /** `7` and `m` in a chord symbol are small, the figures raised. */
    readonly 'small-figures': readonly ["jazzchords", ""];
    readonly 'title-left': readonly ["titleleft", ""];
    /** The engraver draws a slur from grace notes to their note by itself. */
    readonly 'plain-graces': readonly ["graceslurs", "0"];
    /** A new key is not announced at the end of the line before it. */
    readonly 'no-key-warning': readonly ["keywarn", "0"];
    /** Of several staves, one that rests for a whole line of music is left out. */
    readonly 'no-empty-staves': readonly ["staffnonote", "0"];
    /** The last line of music is as wide as the others, however short it is. */
    readonly 'full-last-line': readonly ["stretchlast", "1"];
    readonly 'level-beams': readonly ["flatbeams", ""];
};
/** The box of the bar numbers is said with their font. */
export type ScoreLook = keyof typeof LOOKS | 'boxed-numbers';
/** Whether a score looks that way: of several lines about it, the last holds. */
export declare function hasScoreLook(walk: ScoreWalk, look: ScoreLook): boolean;
/** Have a score look that way, or as it would without saying so. */
export declare function toggleScoreLook(walk: ScoreWalk, look: ScoreLook): ScoreEdit;
/** A line of text over a line of music. */
export interface ScoreTextLines {
    /** As it reads, several of them one under the other. */
    text: string;
    /** In the middle of the page instead of on the left. */
    isCentered: boolean;
}
/** `%` begins a comment, and a `\` the sign of a letter with an accent. */
export declare const escapeScoreLine: (text: string) => string;
export declare const unescapeScoreLine: (text: string) => string;
/**
 * The line in front of which something comes to stand over the line of music
 * an event is in: over that of the top voice, where there are several. Lines
 * that are joined by a `\` are one, and nothing can stand between them.
 */
export declare function findScoreLineTop(walk: ScoreWalk, at: number): number | null;
/** The text written over the line of music an event is in. */
export declare function readScoreTextLines(walk: ScoreWalk, at: number): ScoreTextLines;
/**
 * Write text over the line of music an event is in; no text takes it away. A
 * line of nothing between two others is room, as it is where it is typed.
 */
export declare function setScoreTextLines(walk: ScoreWalk, at: number, { text, isCentered }: ScoreTextLines): ScoreEdit;
export {};
