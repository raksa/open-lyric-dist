import { type ScoreKey } from './score-key.js';
/**
 * Pitches as a score writes them: where on the staff, and how altered. What a
 * piano key, a MIDI note or a step with the arrow keys turns into.
 */
export interface ScorePitch {
    /** The diatonic step: 0 is `C`, 7 is `c`, -7 is `C,`. */
    step: number;
    /** Semitones away from the natural note. */
    alteration: number;
}
/** Which way to spell a note the key has no name for. */
export type ScoreSpelling = 'sharp' | 'flat';
/** The MIDI numbers a keyboard has; nothing is written beyond them. */
export declare const LOWEST_SCORE_MIDI = 12;
export declare const HIGHEST_SCORE_MIDI = 120;
/** What a key signature does to the note at `step`. */
export declare function getSignedAlteration(signature: readonly number[], step: number): number;
/** The MIDI number a note sounds at; a quarter tone lies between two. */
export declare function getScorePitchMidi({ step, alteration }: ScorePitch): number;
export declare function isSameScorePitch(left: ScorePitch, right: ScorePitch): boolean;
/** The note on a line or space of the staff, as the key has it. */
export declare function getKeyScorePitch(step: number, signature: readonly number[]): ScorePitch;
/**
 * Name a MIDI note with no more than one sharp or flat: as the key has it
 * where the key has it, as a natural otherwise, and failing both as a sharp or
 * a flat — `prefer`, or what is usual in the key.
 */
export declare function spellScorePitch(midi: number, signature: readonly number[], prefer?: ScoreSpelling): ScorePitch;
/**
 * Name a MIDI note the way music in a key does: as the key has it, else by
 * what it is there. What leads to the first note of D minor is a C sharp, that
 * of F sharp minor an E sharp, and that of G sharp minor an F double sharp.
 */
export declare function spellScorePitchInKey(midi: number, { tonic, fifths, signature, }: Pick<ScoreKey, 'tonic' | 'fifths' | 'signature'>): ScorePitch;
/** Semitones up or down: sharps on the way up, flats on the way down. */
export declare function shiftScorePitch(pitch: ScorePitch, semitones: number, signature: readonly number[]): ScorePitch;
/** Lines and spaces up or down the staff; the key says what each sounds as. */
export declare function stepScorePitch(pitch: ScorePitch, steps: number, signature: readonly number[]): ScorePitch;
/**
 * The step of a note letter (0 is C … 6 is B) in the octave that brings it
 * nearest to `reference`, the way a melody is typed.
 */
export declare function findNearestScoreStep(letter: number, reference: number): number;
/** Whether a keyboard has the note. */
export declare function isPlayableScorePitch(pitch: ScorePitch): boolean;
