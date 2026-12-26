/**
 * Leaving out the staves that rest for a whole line of music, which a score
 * asks for with `%%staffnonote 0`. `abcjs` takes them out as it reads a tune.
 * That is too early: a voice without its rests sounds too soon, a line in which
 * every voice rests cannot be drawn at all, and what one staff says for all of
 * them, such as a tempo, goes with it. So a tune is read with all its staves
 * ({@link keepScoreEmptyStaves}), and the empty ones are taken out of what is
 * to be drawn ({@link hideScoreEmptyStaves}).
 */
/** Where a brace, a bracket or a bar line through several staves is at. */
type ParsedSpan = 'start' | 'continue' | 'end';
interface ParsedElement {
    el_type: string;
    duration?: number;
    rest?: {
        type: string;
    };
    /** The chord symbols and texts at it. */
    chord?: unknown;
    decoration?: unknown;
    barNumber?: number;
    startEnding?: string;
    endEnding?: boolean;
    startTriplet?: number;
    tripletMultiplier?: number;
    endTriplet?: boolean;
}
interface ParsedStaff {
    voices?: ParsedElement[][];
    /** The name of each of its voices, on the first line, then the short one. */
    title?: string[];
    /** The number of the bar the line begins with, on its first staff. */
    barNumber?: number;
    brace?: ParsedSpan;
    bracket?: ParsedSpan;
    connectBarLines?: ParsedSpan;
}
/** What is read here of a tune that `abcjs` has parsed. */
export interface ParsedStaves {
    lines: {
        staff?: ParsedStaff[];
    }[];
}
/** Whether a tune is to be drawn without its empty staves. */
export declare const hidesScoreEmptyStaves: (tune: string) => boolean;
/** A tune that is read with all its staves; every character is where it was. */
export declare const keepScoreEmptyStaves: (tune: string) => string;
/** What tells whether a staff only rests. */
interface ReadStaff {
    voices?: {
        el_type?: string;
        rest?: unknown;
        chord?: unknown;
    }[][];
}
/** Which staves of a line of music are drawn: those that do not only rest. */
export declare function listShownScoreStaves<Staff extends ReadStaff>(staves: readonly Staff[]): Staff[];
/** Take the staves that only rest out of every line of a tune to be drawn. */
export declare function hideScoreEmptyStaves({ lines }: ParsedStaves): void;
export {};
