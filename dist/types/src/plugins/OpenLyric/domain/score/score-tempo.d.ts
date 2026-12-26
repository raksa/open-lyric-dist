import type { ParsedTempo } from './score-parsed.js';
import { type ScoreMeter } from './score-time.js';
/**
 * What a tempo says, as the notation writes it: `"Andante" 1/4=96 "very"`. A
 * person changes one part of it at a time, and the others stay as they are.
 */
/** The notes a tempo counts, in the order they are offered in. */
export declare const SCORE_TEMPO_BEATS: readonly string[];
/** The parts of a tempo a person writes, each as they read it. */
export interface ScoreTempo {
    /** In front of the number: `Andante`. */
    words: string;
    /** The note that is counted, `1/4`, or several of them: `1/4 3/8`. */
    beat: string;
    /** How many of those come in a minute; none beside words alone. */
    count: string;
}
/** A tempo as it is typed, with its numbers in 0 to 9; its words stay. */
export declare const readTypedScoreTempo: (text: string) => string;
/** Whether a text is a tempo, with a number or with words alone. */
export declare const isScoreTempo: (text: string) => boolean;
/**
 * What has to be put into a tempo of words and a number alone, `"Fast" 120`,
 * and where, for it to say which note it counts: `"Fast" 1/4=120`.
 */
export declare function findScoreTempoGap(text: string, meter: ScoreMeter | null): {
    at: number;
    sign: string;
} | null;
/** Whether a tempo says how fast the music goes, and not in words alone. */
export declare const hasScoreTempoNumber: (text: string) => boolean;
/** What a tempo says, in the time it stands in. */
export declare function parseScoreTempo(text: string, meter: ScoreMeter | null): ScoreTempo;
/** A tempo as a person reads it: `Slow, 1/4 = 60`. */
export declare function describeScoreTempo(text: string, meter: ScoreMeter | null): string;
/**
 * A tempo with other words, another beat or another number in it. What stays
 * the same stays as it is written, and so do the words behind the number, which
 * go on from those in front where the number goes. `''` where nothing is left.
 */
export declare function rewriteScoreTempo(text: string, meter: ScoreMeter | null, { words, beat, count }: ScoreTempo): string;
/**
 * The tempo of the song, `Q:1/4=70`, for a tune whose own is in words alone: a
 * remark, which nobody draws, and which says how fast those words are played.
 */
export declare const noteSongTempo: (field: string) => string;
/**
 * A tune to be played, with the tempo of its song read as if it was its own.
 * Every other character stays where it is.
 */
export declare const readSongTempo: (tune: string) => string;
/** How fast the music goes from a place on. */
export interface ScoreTempoState {
    /** The tempo in force; `null` where nothing has said a number yet. */
    tempo: ParsedTempo | null;
    /** The one that `a tempo` goes back to, and the one `Tempo I` does. */
    before: ParsedTempo | null;
    first: ParsedTempo | null;
    /** Whether that is a number, and not what the name of a tempo stands for. */
    isNumbered: boolean;
}
/** What a tune begins in: the tempo over it, if that has one. */
export declare const startScoreTempo: (own?: ParsedTempo) => ScoreTempoState;
/**
 * How fast the music goes behind a tempo that is written in it. Words alone
 * leave the number that is in force: only where there is none, the name of a
 * usual tempo stands for one, which `abcjs` says. `a tempo` takes back what the
 * tempo in front of it says, and `Tempo I` all of it.
 */
export declare function followScoreTempo(state: ScoreTempoState, mark: ParsedTempo): ScoreTempoState;
