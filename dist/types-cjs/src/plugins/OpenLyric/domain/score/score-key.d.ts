/**
 * The pitch side of a score: note letters, key signatures, and the `K:` field
 * that names them. Checking and transposing share it.
 */
/** One of the settings in a `K:` or `V:` field, and where it stands there. */
export interface ScoreSetting {
    /** Empty for a word by itself. */
    name: string;
    value: string;
    start: number;
    end: number;
}
/** The settings of a `K:` or `V:` field, in their order. */
export declare const listScoreSettings: (text: string) => ScoreSetting[];
/**
 * The clef a `K:` or `V:` field names: `clef=bass`, or its name alone. Of
 * several the last one counts. A voice can be called `tenor`, too: that is
 * its name, not its clef.
 */
export declare const findScoreClef: (text: string) => ScoreSetting | null;
/** What such a field says with another clef: in its place, or behind it all. */
export declare function writeScoreClef(text: string, clef: string): string;
/** A `K:` value in two: the key, and the settings of the staff after it. */
export declare function partScoreKey(value: string): {
    key: string;
    settings: string;
};
/** Note letters by step above C. */
export declare const SCORE_LETTERS: readonly ["C", "D", "E", "F", "G", "A", "B"];
/**
 * The notes a signature is drawn on. An accidental that changes one of them has
 * to name the same note, or the engraver draws and plays both.
 */
export declare const SHARP_NOTES = "fcgdAeB";
export declare const FLAT_NOTES = "BeAdGcF";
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
/**
 * A tune as the engraver can read it: at a key of the pipes it stops, where a
 * `K:` names no clef, or one for drums. It gets the key of D there, with the
 * same sharps; everything keeps its column.
 */
export declare const fitScorePipeKeys: (tune: string) => string;
/**
 * A tenor clef an octave lower or higher, which the engraver has no sign for,
 * and with which it would draw nothing of the score. It gets one without the
 * 8, and sounds as it is meant; among the notes, where every column has to stay
 * what it is, it does not.
 */
export declare const fitScoreTenorClefs: (tune: string) => string;
/** The steps a signature alters: sharps, then flats, in the order of each. */
export declare const listSignatureSteps: (signature: readonly number[]) => number[];
/**
 * What a key with this signature is called: an alteration per step, `C` first.
 * It keeps the tonic of `key` where that is a note of it, in the mode that
 * leaves the fewest signs to add: `Am` with a G sharp is `Am ^g`, and with an
 * F sharp it is `Ador`. Where that cannot be it is a major key, `C ^c`.
 */
export declare function nameScoreKey(signature: readonly number[], key?: Pick<ScoreKey, 'tonic' | 'fifths'> | null): string;
