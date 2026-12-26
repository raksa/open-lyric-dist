/**
 * Finds what is wrong in a score: text that is no notation, bars that do not
 * add up to the time signature, and words with no note to sit under. The
 * engraving library draws such a score anyway, without a word about most of
 * it, so this is the only place the author hears of it.
 */
/** Whose words a problem is about, and in which verse of theirs, from 0 on. */
export interface ScoreProblemWords {
    voice: string;
    verse: number;
}
export interface ScoreProblem {
    /** 0-based line of the score's body. */
    lineIndex: number;
    /** 0-based columns; `end` is exclusive. */
    start: number;
    end: number;
    message: string;
    /** What puts the marked range right, when there is one answer; may be ''. */
    fix?: string;
    /** Of words that find no note. */
    words?: ScoreProblemWords;
    /**
     * What puts it right where the marked range alone cannot. `lines`: the lines
     * of the voices are set by `matchScoreLines`. `rests`: the bar is too short,
     * and lacks rests at its end. `bars`: it is too long, and is more than one.
     */
    repair?: 'lines' | 'rests' | 'bars';
}
/** The `Config` values a score falls back on. */
export interface ScoreDefaults {
    key?: string;
    time?: string;
    tempo?: string;
}
/** Everything wrong in the body of an `ol:Score` fence, in reading order. */
export declare function findScoreProblems(bodyLines: readonly string[], defaults?: ScoreDefaults): ScoreProblem[];
