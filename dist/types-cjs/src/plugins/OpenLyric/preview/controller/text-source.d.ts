/**
 * A block of the text around the section cards, between the way the document
 * writes it and the way a reader edits it (text-editing.ts).
 *
 * The document says what a text is with marks in it: `# ` for a heading, `- `
 * for an item. The reader gets the words and the name of the style apart, so
 * the marks are taken off here and put on again. A text nothing was changed in
 * is written as it was read.
 */
/** What a text can be, in the order the list shows it. */
declare const TEXT_STYLES: readonly [readonly ["text", "Text"], readonly ["heading-1", "Big heading"], readonly ["heading-2", "Heading"], readonly ["heading-3", "Small heading"], readonly ["bullets", "Bulleted list"], readonly ["numbers", "Numbered list"], readonly ["quote", "Quote"]];
type TextStyle = (typeof TEXT_STYLES)[number][0];
interface TextSource {
    /** `null`: none of the above — a table, code, a list in a list. */
    style: TextStyle | null;
    /** What the field shows: the words, without the marks of the style. */
    text: string;
    /** The mark the document has: `##`, `*`, `1.`. */
    mark: string;
}
interface TextEdit {
    start: number;
    end: number;
    nextLines: string[];
    /** The line the text itself starts on, after the edit. */
    textLine: number;
}
declare function splitLines(text: unknown): string[];
/** One block of the document as the field shows it. */
declare function readTextSource(type: string, lines: readonly string[]): TextSource;
/** The lines to write for a text of one style; none for no words at all. */
declare function writeTextSource({ style, text, mark }: TextSource): string[];
/** Whether a line of ``` opens a block these lines do not close. */
declare function hasOpenBlock(lines: readonly string[]): boolean;
/**
 * The edit that puts `nextLines` in the place of lines `start` to `end`, or
 * takes those lines out when there are none. With `setApart`, an empty line
 * keeps the text from running into the one above or below it.
 */
declare function buildTextReplacement(lines: readonly string[], start: number, end: number, nextLines: readonly string[], setApart?: boolean): TextEdit;
/** The edit that adds a text under line `afterLine`; 0 is above everything. */
declare function buildTextInsertion(lines: readonly string[], afterLine: number, nextLines: readonly string[]): TextEdit;
/**
 * `text` with `mark` (`**`, `*`) around the selection — around the word the
 * caret is in when nothing is selected — or with it taken off again. Returns
 * the characters to replace, what to put there, and the selection after it.
 */
declare function toggleTextMark(text: string, selectionStart: number, selectionEnd: number, mark: string): {
    start: number;
    end: number;
    insertText: string;
    selectionStart: number;
    selectionEnd: number;
};
export { TEXT_STYLES, buildTextInsertion, buildTextReplacement, hasOpenBlock, readTextSource, splitLines, toggleTextMark, writeTextSource, };
export type { TextEdit, TextSource, TextStyle };
