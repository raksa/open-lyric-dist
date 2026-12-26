import { type ScoreEdit } from './score-edit.js';
import { type ScoreLine, type ScoreToken } from './score-lexer.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * The old way to begin a new staff: a `!` by itself among the notes. Other
 * programs read it as one for as long as no other `!` comes behind it, as in
 * `!trill!`, and take a change of key right behind it for notes: `! [K:D] E8`.
 */
export declare const isScoreLineSign: ({ type }: ScoreToken) => boolean;
/**
 * Whether a line has such a `!` that the engraver takes for something else, for
 * another `!` further on in the line, or for the field right behind it.
 */
export declare const isScoreLineSignMisread: ({ text, tokens }: ScoreLine) => boolean;
/**
 * Make an edit of a score that may have such a `!`. Where the edit writes
 * something that others do not read behind it, or changes the bars around it,
 * the `!` becomes a real line break first. In a line the edit leaves alone it
 * stays.
 */
export declare function onScoreLineBreaks(walk: ScoreWalk, edit: (walk: ScoreWalk) => ScoreEdit): ScoreEdit;
