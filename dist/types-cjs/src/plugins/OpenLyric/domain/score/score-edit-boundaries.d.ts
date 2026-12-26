import { type ScoreBoundary, type ScoreBoundaryMarks } from './score-boundaries.js';
import { ScoreRewrite } from './score-edit.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Writing what is said between two bars: as one bar line inside a line of
 * music, in two halves where a line ends — a repeat, and the number of an
 * ending, are drawn where they are written, and belong over the bar they
 * begin with, not at the end of the line above it.
 */
/**
 * A bar line with the ending it opens: `|1`, `:|2`, `||[1`, `[1`. An ending
 * that stops at a thin line needs one nobody sees behind it, `| [|]` — in front
 * of it, the engraver would not count the bar.
 */
export declare function formatScoreBarLine({ symbol, isStart, ending, endsEnding, }: ScoreBoundaryMarks): string;
/**
 * Where a bar line begins: at the dot in front of it, where it is dotted —
 * `.|` — but not at what else belongs to it, such as `!segno!|`.
 */
export declare function startOfScoreBarLine(walk: ScoreWalk, line: ScoreEvent): number;
/** What is written at a bar line, for the performer or over it: `!segno!`. */
export declare const readScoreBarLineSigns: (walk: ScoreWalk, line: ScoreEvent) => string;
/**
 * Take a bar line out of its line. The notes on its two sides stay parted:
 * joined, they would go under one beam. What is written at it stays, and is
 * then that of the note after it — `next`, unless that is another one.
 */
export declare function cutScoreBarLine(rewrite: ScoreRewrite, walk: ScoreWalk, line: ScoreEvent, next?: ScoreEvent | null): void;
/** Whether a line of the drawing ends between two bars. */
export declare function isScoreBoundaryParted(walk: ScoreWalk, { voice, line, first }: ScoreBoundary): boolean;
/** Say something else between two bars; what is written there twice goes. */
export declare function writeScoreBoundary(rewrite: ScoreRewrite, walk: ScoreWalk, boundary: ScoreBoundary, marks: ScoreBoundaryMarks): void;
/**
 * Where the two bars beside a boundary become one: an ending over the first of
 * them that stopped there stops behind both. It would run on otherwise.
 */
export declare function carryScoreEndingStop(rewrite: ScoreRewrite, walk: ScoreWalk, boundary: ScoreBoundary): void;
/**
 * Write the boundaries `isMeant` names the way their place asks for, after
 * lines of music were parted or joined there. What they say stays the same.
 */
export declare function settleScoreBoundaries(walk: ScoreWalk, isMeant: (number: number) => boolean): string[];
