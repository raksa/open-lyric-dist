import type { ScoreLine, ScoreToken } from './score-lexer.js';
/**
 * Grace notes as they are written, `{/ga}`, and what the engraver makes of
 * them: it passes over some of what may stand between the braces, or sets it
 * somewhere else, and says nothing of it.
 */
/** Something between the braces that does not do what it says. */
export interface ScoreGraceProblem {
    /** 0-based columns of the line; `end` is exclusive. */
    start: number;
    end: number;
    message: string;
    /** What puts the marked range right. */
    fix: string;
}
/** The stroke of a crushed grace note. */
export declare const isScoreGraceStroke: (token?: ScoreToken) => boolean;
/**
 * Signs and texts that stand in front of an `&`: the engraver sets them at the
 * first note of the part that begins there.
 */
export declare const findScoreSignsBeforeParts: ({ text, tokens, }: Pick<ScoreLine, "text" | "tokens">) => ScoreGraceProblem[];
/** Everything the grace notes of a line of music say in vain. */
export declare function findScoreGraceProblems({ text, tokens, }: Pick<ScoreLine, 'text' | 'tokens'>): ScoreGraceProblem[];
