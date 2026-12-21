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
/** {@link parseScoreLength} the other way. */
export declare function formatScoreLength([numerator, denominator]: Fraction): string;
/** Can one note head with its dots last this long? (1/2, 3/8, 7/16 …) */
export declare function isOneNoteLong(length: Fraction): boolean;
/**
 * The fewest notes that last `length` together: 5/8 is 1/2 and 1/8. None for
 * a length that only a tuplet has, such as 1/12.
 */
export declare function splitIntoNotes([numerator, denominator]: Fraction): Fraction[];
export interface ScoreMeter {
    /** As written, for messages. */
    text: string;
    /** The length of a bar, or `null` for free time. */
    bar: Fraction | null;
    /** The note the signature counts in: 8 for `6/8`. */
    unit: number;
    /** Beats of three, as in `6/8`. */
    isCompound: boolean;
}
/** Read an `M:` value; `undefined` when it is not a time signature. */
export declare function parseScoreMeter(value: string): ScoreMeter | undefined;
/** Read an `L:` value; `undefined` when it is not a note length. */
export declare function parseScoreUnit(value: string): Fraction | undefined;
/**
 * The note length `L:` stands for until a score sets one: a sixteenth in
 * times shorter than 3/4, an eighth otherwise.
 */
export declare function getDefaultScoreUnit(meter: ScoreMeter | undefined): Fraction;
