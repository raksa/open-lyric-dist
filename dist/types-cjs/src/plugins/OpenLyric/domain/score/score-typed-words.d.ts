/** Whether a syllable is the number of a verse: `1.`, `2)`. A blank behind it ends no word. */
export declare const isScoreVerseNumber: (text: string) => boolean;
/**
 * A line of typed words, as a `w:` line has them. The number it begins with
 * goes with the first syllable, but for one that has a note already: `number`
 * is that of the words there are, and it is not moved.
 */
export declare function writeTypedWords(typed: string, number?: string): string;
/** The words of a `w:` line, as they are typed. */
export interface ScoreTypedWords {
    text: string;
    /** Where each step of the line stands in it. */
    places: {
        start: number;
        end: number;
    }[];
    /** The text up to the number of the verse, where that has a note of its own. */
    number: string;
}
export declare function readTypedWords(line: string): ScoreTypedWords;
