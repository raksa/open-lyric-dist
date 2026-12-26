import type { ScoreTransposition } from './score-rewrite.js';
/** What names a chord to a player; `null` for a text that does not. */
export declare function readScoreChord(text: string): {
    root: string;
    kind: string;
    bass: string;
} | null;
/**
 * A chord symbol as it is typed, the way it is written: `am7/g` is `Am7/G`.
 * What names no chord, and does not say that there is none, stays as it was
 * typed, and is said not to be one: it does not move with the music.
 */
export declare function tidyScoreChord(typed: string): {
    text: string;
    isChord: boolean;
};
/**
 * A chord symbol moved, and spelt as the major key `chordKey` spells it;
 * without one, each of its notes by the name as far from its own. `null` for a
 * text that names no chord. Of several lines, each that names one moves.
 */
export declare function moveScoreChordSymbol(value: string, transposition: ScoreTransposition, chordKey?: string): string | null;
/**
 * A chord symbol as the engraver has to be given it: behind a slash it reads a
 * bass note in capitals, and leaves out all else.
 */
export declare const drawScoreChordSymbol: (value: string) => string;
/** The other way round: a chord symbol the engraver has read, as it was typed. */
export declare const typeDrawnChordSymbol: (drawn: string) => string;
