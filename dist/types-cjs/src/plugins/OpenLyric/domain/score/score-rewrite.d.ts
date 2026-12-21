import type { ScoreLine } from './score-lexer.js';
export interface ScoreTransposition {
    /** Up; down when negative. */
    semitones: number;
    /**
     * How many letters the notes move: 4 takes C to Gb, 3 takes it to F#.
     * Without it, every key lands on the signature with the fewest accidentals.
     */
    letters?: number;
}
export interface ScoreRewriteOptions {
    transposition?: ScoreTransposition | null;
    /** The key of a score that names none: the song's. */
    key?: string;
    hideChords?: boolean;
    simplifyChords?: boolean;
}
export interface RewrittenScoreLine {
    text: string;
    /** Where the columns drift apart: a column here, and the one it came from. */
    shifts: [column: number, sourceColumn: number][];
}
/**
 * From one song key to another, by the shorter way: B is one below C, not
 * eleven above. `semitones` fixes the distance instead. `null` means there is
 * nothing to move.
 */
export declare function createScoreTransposition(sourceKeyText: string, targetKeyText: string, semitones?: number): ScoreTransposition | null;
/** Rewrite a parsed score line by line; the lines keep their numbers. */
export declare function rewriteScoreLines(lines: readonly ScoreLine[], options: ScoreRewriteOptions): RewrittenScoreLine[];
