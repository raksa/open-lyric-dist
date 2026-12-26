import { type ScorePlace } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * A note a bar line falls into is written as two, tied, and a rest as two
 * rests. Where that line goes again, the pieces are one note again.
 */
/** A place in the music of a voice: so far into one of its bars. */
export interface ScoreBarPlace {
    voice: string;
    bar: number;
    time: Fraction;
}
/**
 * The score with each note in one piece again that a bar line had parted which
 * stood at one of `gone`: tied notes of one pitch, with nothing written at the
 * later ones, where they stand in one bar and one note lasts as long. The same
 * for rests.
 */
export declare const joinScorePieces: (walk: ScoreWalk, gone: readonly ScoreBarPlace[]) => string[];
/**
 * The score once somebody took the bar lines at `gone` away: two notes that
 * were tied over one of them are one, wherever one note lasts as long. What
 * else stands there stays as it was written.
 */
export declare const joinTiedScoreNotes: (walk: ScoreWalk, gone: readonly ScoreBarPlace[]) => string[];
/**
 * The lines of `next`, what an edit made of `walk`, without the ties that lead
 * nowhere since; the note one led to says itself how it sounds. `kept` are all
 * the notes there are still, as they were, in order. `null` where every tie
 * leads where it did.
 */
export declare function cutStrayScoreTies(walk: ScoreWalk, next: ScoreWalk, kept: readonly ScoreEvent[]): string[] | null;
/** Where the same events stand in `lines`, which say them a little otherwise. */
export declare function followScorePlaces(walk: ScoreWalk, lines: readonly string[], places: readonly ScorePlace[]): ScorePlace[];
