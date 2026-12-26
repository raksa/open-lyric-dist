import { type ScoreEdit, type ScoreRewrite } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * An edit made in two steps. Some notation says a thing in short — `Z4` for
 * four bars of rest, `A>B` for a dotted pair — and is written out before one
 * part of it can change. To whoever asked for the edit, it is one.
 */
/** A score something was written out in: how it reads, and where its events went. */
export interface OpenedScore {
    walk: ScoreWalk;
    indexOf: (index: number) => number | null;
}
/** Read the score as a rewrite leaves it. */
export declare function rereadScore(walk: ScoreWalk, rewrite: ScoreRewrite): OpenedScore;
/**
 * What an edit made on an opened score answers. The notes a refusal shows
 * stand somewhere else in the score as it is written: it shows none.
 */
export declare const fromOpenedScore: (edit: ScoreEdit) => ScoreEdit;
/**
 * Make an edit at `at` on the score with what was in its way written out;
 * `opened` is `null` where nothing was.
 */
export declare function onOpenedScore(walk: ScoreWalk, at: number, opened: OpenedScore | null, edit: (walk: ScoreWalk, at: number) => ScoreEdit): ScoreEdit;
