/**
 * A tune that `abcjs` has parsed, written out in the order it is played in.
 *
 * `abcjs` goes round the repeats itself, but joins tied notes only after that,
 * and by their line or space alone: a tie into the second ending would hold
 * its note through the first. And what has changed on the way, the clef or the
 * time, stays changed when the music goes back.
 */
import { type ParsedTempo, type ParsedTune } from './score-parsed.js';
import { type PlayedSection, type ScoreSignal } from './score-road.js';
/** A tempo, and when it begins. */
export interface PlayedTempo {
    /** In whole notes from the start. */
    time: number;
    /** `null` where the tune says nowhere how fast it goes. */
    tempo: ParsedTempo | null;
}
/**
 * The parts of a tune that a label or a signal names, in the order they are
 * played in. To be asked before {@link writeOutScoreRepeats}.
 */
export declare function listPlayedSections(tune: ParsedTune, signals: readonly ScoreSignal[]): PlayedSection[];
/**
 * Write a tune out as it is played: every repeat and each of its endings in
 * turn, and what a `D.C.` or `D.S.` goes back to, in one line of music. What it
 * says of the tempo is taken out of it, and comes back as a list.
 */
export declare function writeOutScoreRepeats(tune: ParsedTune): PlayedTempo[];
