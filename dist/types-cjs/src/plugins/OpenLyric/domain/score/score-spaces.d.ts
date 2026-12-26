/** Space between two lines of a score, `%%vskip 40`. */
/** What is read here of a line of a tune that `abcjs` has parsed. */
interface ParsedLine {
    staff?: unknown;
    /** Text over the line of music that comes next, or the pieces of it. */
    text?: unknown;
    /** A title over it. */
    subtitle?: unknown;
    /** A short line across, with the space over that. */
    separator?: {
        spaceAbove?: number;
    };
    /** The space over it. */
    vskip?: number;
}
/** How long that is in points, in which the engraver counts. */
export declare function readScoreLength(text: string): number;
/**
 * Have the space drawn that stands over a line across or over a title: `abcjs`
 * leaves it out there.
 */
export declare function fitScoreSpaces(parsed: {
    lines: ParsedLine[];
}): void;
export {};
