import { type ScorePitch } from './score-pitch.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * What a note is on the staff, which need not be what is written. `octave=` of
 * its voice draws it octaves higher or lower, `%%visualtranspose` by as many
 * semitones as it says, in another key; and under a clef with an 8 the lines
 * stand for notes an octave away. Whoever reads the staff sees no notation: a
 * note is called what it is there.
 */
/** Where a note is, or would be: at an event, or behind all of a voice. */
export interface ScorePitchPlace {
    at: number | null;
    voice: string;
}
/**
 * How many semitones above what is written the staff is drawn at a place: what
 * the last `%%visualtranspose` says above its line. Drums stay where they are.
 */
export declare function readScoreTransposition(walk: ScoreWalk, place: ScorePitchPlace): number;
/** How many lines and spaces higher than it is written a note is drawn. */
export declare const readScoreDrawnSteps: (walk: ScoreWalk, place: ScorePitchPlace) => number;
/** The note somebody reads on the staff where `pitch` is written. */
export declare function readScoreStaffPitch(walk: ScoreWalk, place: ScorePitchPlace, pitch: ScorePitch): ScorePitch;
/** The MIDI number a note is heard at where `pitch` is written. */
export declare function readScoreHeardMidi(walk: ScoreWalk, place: ScorePitchPlace, pitch: ScorePitch): number;
/** How many semitones above what is written the notes at a place are heard. */
export declare const readScoreHeardShift: (walk: ScoreWalk, place: ScorePitchPlace) => number;
