/**
 * The pitch side of a score: note letters, key signatures, and the `K:` field
 * that names them. Checking and transposing share it.
 */
/** Note letters by step above C. */
export declare const SCORE_LETTERS: readonly ["C", "D", "E", "F", "G", "A", "B"];
/** Most sharps, or flats, a signature can have. */
export declare const MAX_SIGNATURE_FIFTHS = 7;
/** An accidental as semitones, and back. Quarter tones are halves. */
export declare const ACCIDENTAL_SEMITONES: Record<string, number>;
export declare function formatAccidental(semitones: number): string | null;
/** Semitones of a natural note, counted from middle C, by diatonic step. */
export declare function getNaturalSemitones(step: number): number;
/** The diatonic step of a written note: 0 is `C`, 7 is `c`, -7 is `C,`. */
export declare function getNoteStep(letter: string, octave: string): number;
/** {@link getNoteStep} the other way: `7` is `c`, `14` is `c'`. */
export declare function formatNoteStep(step: number): string;
/** The alteration of each step (C first) in a signature of `fifths` sharps. */
export declare function getSignature(fifths: number): number[];
/** Sharps in the major key on `tonic` (`F#` → 6, `Bb` → -2). */
export declare function getMajorFifths(tonic: string): number;
/** The major key with `fifths` sharps: how chords of that signature are spelt. */
export declare function getMajorTonic(fifths: number): string;
export interface ScoreKey {
    /** `F#`, or empty for a key without one (`none`, the pipes' `HP`). */
    tonic: string;
    /** Sharps (positive) or flats (negative) in the signature. */
    fifths: number;
    /** Where the tonic stands in the value. */
    tonicStart: number;
    /** Accidentals added to the signature (`K:D =c`), with their place. */
    extras: {
        accidental: string;
        letter: string;
        start: number;
        end: number;
    }[];
    /** The signature itself, extras applied: an alteration per step. */
    signature: number[];
}
/**
 * Read a `K:` value. `null` means the value changes no key (a clef on its
 * own); `undefined` that it is not one abcjs knows.
 */
export declare function parseScoreKey(value: string): ScoreKey | null | undefined;
