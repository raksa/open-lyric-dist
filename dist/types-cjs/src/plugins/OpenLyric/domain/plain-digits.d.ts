/**
 * Numbers as they are typed. The keyboard of many a language writes digits of
 * its own, `១២`, and wide ones beside wide signs, `３／４`; the notation and the
 * program know 0 to 9.
 */
/** A number, a time or a tempo in the digits 0 to 9: `៣／៤` is `3/4`. */
export declare const toPlainDigits: (text: string) => string;
/** The number a text says; `NaN` where it says none. */
export declare const readPlainNumber: (text: string) => number;
/** The same of a text that may be words, which stay as they are typed. */
export declare function toPlainNumbers(text: string): string;
