/**
 * Click a line of a section and type.
 *
 * The rendered line is replaced by a field that holds its words. Its chords go
 * back on them (line-words.ts) when Enter, or tapping anything else, writes that
 * one line through `replaceDocumentLineRange`. "Add a line" at the end of a
 * card, or from the menu of a line (line-menu.ts), opens the same field for a
 * line that is not in the document yet; Enter there keeps it and opens the next
 * one, so a verse can be typed line after line.
 *
 * A line is remembered as its section and its place in it, never as a line
 * number of the document: a write above it moves every number below.
 *
 * Markdown panel only. Sheet music has its own editor, and `Config` its own
 * controls, so neither takes this one.
 */
declare const LINE_SELECTOR = ".ol-preview-line[data-editor-line]";
/** What inside a line answers a click itself. */
declare const OWN_CLICK_SELECTOR = "a, button, input, textarea, select, form, [data-chord-key], [data-preview-action], [data-preview-target-id]";
/** The line that closes a section. */
declare const FENCE_END_RE: RegExp;
declare const FENCE_END_MESSAGE = "A line with only ``` would end this part. Remove it or add other text to that line.";
/** A second click this soon after the first is a double-click. */
declare const DOUBLE_CLICK_MS = 600;
declare function normalizeLines(text: unknown): string[];
/**
 * Offsets of `source` that are printed as lyric: all but the chords, the
 * `{…}` directives, the bars and the repeat counts.
 */
declare function listLyricOffsets(source: string): number[];
/**
 * The letters of a text, each with its offset. White space is left out: a
 * render pads with spaces of its own, so it is not worth comparing.
 */
declare function listLetters(text: string): {
    character: string;
    offset: number;
}[];
/** The lyric letters of a rendered line, each with its text node. */
declare function listPrintedLetters(line: HTMLElement): {
    character: string;
    offset: number;
    node: Text;
}[];
declare function joinLetters(letters: Array<{
    character: string;
}>): string;
/**
 * The text node under a point of the page, and the place in it. Browsers also
 * answer with a place inside a Khmer letter.
 */
declare function readPointedText(clientX: number, clientY: number): {
    node: Node | null;
    offset: number;
};
/**
 * The offset in `source` of the place clicked in the rendered line; its end
 * when the click was not on a letter or the two texts cannot be matched up.
 *
 * Letters are counted and white space is not, because the renderer pads a
 * chorded line with spaces of its own.
 */
declare function locateLineSourceOffset(line: HTMLElement, source: string, { node, offset }: {
    node: Node | null;
    offset: number;
}): number;
/** The lines between a card's opening and closing line, or `null`. */
declare function readCardBody(card: HTMLElement | null): {
    start: number;
    end: number;
    name: string;
    chordStyle: import("./section-chords.js").ChordInsertStyle;
} | null;
declare function findLineElement(card: HTMLElement, lineNumber: number): HTMLElement | null;
declare function growField(field: HTMLTextAreaElement): void;
/**
 * Put the cursor where a field was pressed. A finger means a word and not the
 * gap between two of its letters: the cursor goes behind the word, as on an
 * iPhone, for there it is deleted and written on. In front of a word it stays.
 */
declare function placeCursor(controller: any, field: HTMLInputElement | HTMLTextAreaElement, offset: number): void;
declare function applyPreviewControllerLineEditingMethods(PreviewControllerClass: any): void;
export { DOUBLE_CLICK_MS, FENCE_END_MESSAGE, FENCE_END_RE, LINE_SELECTOR, OWN_CLICK_SELECTOR, applyPreviewControllerLineEditingMethods, findLineElement, growField, joinLetters, listLetters, listLyricOffsets, listPrintedLetters, locateLineSourceOffset, normalizeLines, placeCursor, readCardBody, readPointedText, };
