import { type ScoreClipRow } from './score-edit-across.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/** All that notes struck together are written as, as {@link clearWholeScoreNote} has it. */
export declare const listWholeScoreNote: (walk: ScoreWalk, at: number) => number[];
/**
 * Clear one note, or all that are struck together: each piece it is written as
 * leaves a rest. `only` is one of several struck together; the others stay, and
 * so do those that a piece of it is struck with. What is left of it is selected.
 */
export declare function clearWholeScoreNote(walk: ScoreWalk, at: number, only?: number | null): ScoreEdit;
/**
 * Copy one note, or all that are struck together, or `only` one of these: as
 * long as it is held, over bar lines too. A piece of it that has a sign, a word
 * or a chord symbol of its own stays one by itself.
 */
export declare function copyWholeScoreNote(walk: ScoreWalk, at: number, only?: number | null): ScoreClipRow[];
/**
 * Write a note, as long as it is held, once more after it ends. Even one that is
 * as long as its bar is one note then: other parts that are there stay.
 */
export declare function repeatWholeScoreNote(walk: ScoreWalk, at: number): ScoreEdit;
