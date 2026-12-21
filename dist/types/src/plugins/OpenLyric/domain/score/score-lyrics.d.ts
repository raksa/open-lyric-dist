/**
 * The `w:` lines of a score: which syllable lands under which note.
 */
/** What one step of a `w:` line does. */
export interface ScoreSyllable {
    /**
     * `syllable` sits under the next note; `note` leaves a note without words;
     * `bar` moves to the next bar line.
     */
    type: 'syllable' | 'note' | 'bar';
    /** 0-based columns in the line. */
    start: number;
    end: number;
}
/** The notes and bar lines a `w:` line is laid under, in order. */
export type ScoreRowEvent = 'note' | 'rest' | 'bar';
/**
 * Songs in scripts that run their words together mark the breaks with a
 * zero-width space (Khmer, Thai, Lao …). In a `w:` line it moves to the next
 * note, as the space it stands for does; the engraver only knows the space.
 */
export declare function spaceScoreLyrics(text: string): string;
/** Split a whole `w:` line into steps, the way the engraver reads it. */
export declare function parseScoreLyrics(line: string): ScoreSyllable[];
/** The syllables of a `w:` line that find no note in the line above it. */
export declare function findUnsungSyllables(steps: readonly ScoreSyllable[], row: readonly ScoreRowEvent[]): ScoreSyllable[];
