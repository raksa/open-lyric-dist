/**
 * Note lengths and time signatures of a score, as exact fractions of a whole
 * note — a triplet eighth is 1/12, which no float holds.
 */
export type Fraction = readonly [numerator: number, denominator: number];
export declare const ZERO: Fraction;
export declare const ONE: Fraction;
export declare function fraction(numerator: number, denominator?: number): Fraction;
export declare function add(left: Fraction, right: Fraction): Fraction;
export declare function subtract(left: Fraction, right: Fraction): Fraction;
export declare function multiply(left: Fraction, right: Fraction): Fraction;
export declare function divide(left: Fraction, right: Fraction): Fraction;
/** Negative when `left` is the shorter one, 0 when they are equal. */
export declare function compare(left: Fraction, right: Fraction): number;
export declare function formatFraction([numerator, denominator]: Fraction): string;
/** `''` → 1, `2` → 2, `/` → 1/2, `//` → 1/4, `3/2` → 3/2. */
export declare function parseScoreLength(text?: string): Fraction;
/** What a length of 0 stands for: the head of a quarter note, without a stem. */
export declare const STEMLESS_LENGTH: Fraction;
/**
 * How long a note or a rest is that is written with such a length where `L:`
 * is `unit`, in whole notes.
 */
export declare const measureScoreLength: (written: Fraction, unit: Fraction) => Fraction;
/** {@link parseScoreLength} the other way. */
export declare function formatScoreLength([numerator, denominator]: Fraction): string;
export declare const SHORTEST_NOTE: Fraction;
/** A note as it is drawn: its head by how long it is, and its dots. */
export interface ScoreNoteHead {
    value: Fraction;
    dots: number;
}
/** The one note that lasts `length`: 7/8 is a half note with two dots. */
export declare function readNoteHead([numerator, denominator,]: Fraction): ScoreNoteHead | null;
/** How long a note is with `dots` dots: each adds half of the one before. */
export declare const dotNote: (value: Fraction, dots: number) => Fraction;
/** Can one note head with its dots last this long? (1/2, 3/8, 7/16 …) */
export declare const isOneNoteLong: (length: Fraction) => boolean;
/** The same for a rest: a whole rest is the longest there is. */
export declare const isOneRestLong: (length: Fraction) => boolean;
/** The most that is taken for a length, in whole notes. */
export declare const LONGEST_LENGTH: Fraction;
/** Whether a length is longer than anybody means: a number with digits too many. */
export declare const isMistypedLength: ([numerator, denominator]: Fraction) => boolean;
/**
 * The fewest notes that last `length` together: 5/8 is 1/2 and 1/8. None for
 * a length that only a tuplet has, such as 1/12, or that is too short.
 */
export declare const splitIntoNotes: (length: Fraction) => Fraction[];
/** The same for rests. */
export declare const splitIntoRests: (length: Fraction) => Fraction[];
export interface ScoreMeter {
    /** As written, for messages. */
    text: string;
    /** The length of a bar, or `null` for free time. */
    bar: Fraction | null;
    /**
     * How long a bar may be as well, where times take turns: a bar of `3/4 2/4`
     * is as long as either says. A new one is as long as the time says whose turn
     * it is: see `score-turns.ts`.
     */
    turns?: Fraction[];
    /** The note the signature counts in: 8 for `6/8`. */
    unit: number;
    /** Beats of three, as in `6/8`. */
    isCompound: boolean;
}
/** Read an `M:` value; `undefined` when it is not a time signature. */
export declare function parseScoreMeter(value: string): ScoreMeter | undefined;
/** Every length a bar may have in a time; none in free time. */
export declare const listScoreBarLengths: (meter: ScoreMeter | null | undefined) => Fraction[];
/** Whether a bar of this length is a whole one. */
export declare const isWholeScoreBar: (meter: ScoreMeter | null | undefined, length: Fraction) => boolean;
/** Whether a bar of this length is shorter than its time says. */
export declare const isShortScoreBar: (meter: ScoreMeter | null | undefined, length: Fraction) => boolean;
/**
 * A time signature as it is typed, the way it is written — `undefined` where it
 * is none. `c` stands for common time, which the notation writes `C`: a small
 * letter is a sign of old music there, and so is `o`. Times that take turns
 * stand side by side; the engraver draws the plus between them.
 */
export declare function readTypedScoreTime(value: string): string | undefined;
/** Read an `L:` value; `undefined` when it is not a note length. */
export declare function parseScoreUnit(value: string): Fraction | undefined;
/**
 * The note length `L:` stands for until a score sets one: a sixteenth in
 * times shorter than 3/4, an eighth otherwise.
 */
export declare function getDefaultScoreUnit(meter: ScoreMeter | undefined): Fraction;
