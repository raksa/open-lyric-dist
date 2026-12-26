/**
 * The lines of pasted lyrics, as the lines of a section: a row of chords over
 * the words goes into the words, `x2` is written `(2x)`, and a bracket that
 * holds no chord becomes a parenthesis. `pasted-lyrics.ts` finds the sections.
 */
declare const REPEAT_SOURCE: string;
/** `១២` is 12, and so is `012`. */
declare function readNumber(digits?: string): string;
/** `x2`, `(2x)` and `[x 2]` at the end of a line, and the line without it. */
declare function takeRepeat(line: string): {
    text: string;
    repeat: number;
    suffix: string;
};
/** Whether the line says how often to sing the part, and nothing else. */
declare function isRepeatAlone(line?: string): boolean;
declare function isChordRow(line: string): boolean;
/**
 * A line as it is typed into a part that is played. Names of chords and nothing
 * else are chords, and get their bars; what has bars or brackets has them
 * already.
 */
declare function writePlayedLine(line: string): string;
declare function writeSectionLines(header: string, lines: readonly string[]): string[];
/** What two texts of one part have in common, however they are written. */
declare function readWords(lines: readonly string[]): string;
export { REPEAT_SOURCE, isChordRow, isRepeatAlone, readNumber, readWords, takeRepeat, writePlayedLine, writeSectionLines, };
