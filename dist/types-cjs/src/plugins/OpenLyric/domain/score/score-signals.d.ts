/**
 * Signals in the notation for the program that plays it, which are drawn
 * nowhere: a remark within the music, `[r:section Verse 1]`, right in front of
 * the note where that part of the song begins. What a label over the staff,
 * `P:Verse 1`, says to a reader as well, this says to the program alone.
 */
import type { ScoreSignal } from './score-road.js';
/** Every part of the music that a signal in `tune` names. */
export declare function readScoreSignals(tune: string): ScoreSignal[];
