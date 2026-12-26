import { type ScoreEdit, type ScorePlace, ScoreRewrite } from './score-edit.js';
import { type ScoreEvent, type ScoreVoice, type ScoreWalk } from './score-walk.js';
/**
 * Lines inside a bar. A dotted one parts a long bar to the eye — three and two
 * beats of a 5/4 — and is no end of it: the bar is as long as before, and what
 * is counted, moved or put in goes by the bar.
 */
/**
 * A line that divides nothing: a dotted one, `.|`, which the engraver draws
 * but no bar ends with, or one nobody sees, `[|]`.
 */
export declare const isLooseScoreLine: ({ kind, symbol, isDividing }: ScoreEvent) => boolean;
/** The note or rest after a line inside a bar; none for one at its edge. */
export declare const findAfterLooseLine: (walk: ScoreWalk, line: ScoreEvent) => ScoreEvent | undefined;
/**
 * Where a bar line is written that comes in front of `next`: in front of the
 * fields that stand there — a change of key belongs to the bar it opens —
 * or, where `next` begins a line, at the end of the line above, of its voice
 * where each line says which one it is of. A line that stands there already and
 * divides nothing is written anew as this one.
 */
export declare function writeScoreLineBefore(rewrite: ScoreRewrite, walk: ScoreWalk, voice: ScoreVoice, next: ScoreEvent, symbol?: string): void;
/** Whether a dotted line is chosen, or a note that has one in front of it. */
export declare const hasScoreDottedLine: (walk: ScoreWalk, at: number) => boolean;
/**
 * Take a line out of its bar, in every voice that has one at that time: it is
 * one line to who looks at the score. What comes after it is selected then,
 * unless it is to be `next`.
 */
export declare function cutLooseScoreLines(walk: ScoreWalk, at: number, next?: ScoreEvent | undefined): ScoreEdit;
/**
 * Write a dotted line in front of the note or rest `at`, or take away the one
 * that stands there. It goes through every voice in which a note begins at that
 * time; one that sounds through it, or has a second part, has none.
 */
export declare function toggleScoreDottedLine(walk: ScoreWalk, at: number): ScoreEdit;
/**
 * Take the lines out of the bars `numbers` that part nothing there any more:
 * at the start or the end of the bar, or right behind another one.
 */
export declare function dropStrayScoreLines(lines: string[], { defaults }: ScoreWalk, numbers: ReadonlySet<number>, places: readonly ScorePlace[]): {
    lines: string[];
    places: ScorePlace[];
};
