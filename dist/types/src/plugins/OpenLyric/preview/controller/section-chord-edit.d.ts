/**
 * Changing a chord by clicking it.
 *
 * A reader who only wants `G` to become `Em`, or wants a bar in front of a
 * chord, should not have to find the bracket in a textarea. Clicking a chord
 * in the markdown preview opens a small popover at that chord: the song's
 * chords, the chords of its key and the root/type/bass builder to change it
 * to, a button that adds or removes its leading bar (`[G]` ⇄ `|[G]`), and one
 * that removes the chord.
 *
 * It works on two surfaces, and the popover is the same on both:
 *
 * - **A section card.** The change is one text edit on that chord's source
 *   line (`replaceDocumentLineRange`), so it is one undo step and the panel
 *   re-renders from the document, like every other in-preview edit.
 * - **The live preview beside an open section editor** (section-editing.ts).
 *   The change goes into the editor's textarea — the draft — and reaches the
 *   document with the reader's Save, or not at all on Cancel.
 *
 * A rendered chord carries no source position, only its line
 * (`data-editor-line`). It is found again in the source by its place in the
 * line: the n-th chord button of a rendered line is the n-th chord token of
 * the source line, and the edit is refused unless the two lines name the same
 * chords in the same order — so markup the document has moved on from changes
 * nothing.
 *
 * Markdown panel only. The lyric/presentation panel keeps its chords as
 * chord-diagram triggers.
 */
type LineChordSpan = {
    start: number;
    end: number;
    chord: string;
    kind: 'bracket' | 'bare';
};
type LineChordEdit = {
    type: 'change';
    chord: string;
} | {
    type: 'toggle-bar';
} | {
    type: 'remove';
};
type LineChordChange = {
    text: string;
    start: number;
    end: number;
    insertText: string;
    caret: number;
};
declare const INLINE_TOKEN_RE: RegExp;
declare const CHORD_PARTS_RE: RegExp;
/** Every `[…]` of a line that the preview renders as a chord, in order. */
declare function listBracketChordSpans(line: any): LineChordSpan[];
/** Every bare chord symbol of a progression line (`| G | D/F# |`), in order. */
declare function listBareChordSpans(line: any): LineChordSpan[];
/**
 * The source span of the `chordIndex`-th chord a rendered line shows.
 *
 * `renderedChords` is what the line's chord buttons name, in order. A line
 * renders either its bracketed chords or — a progression — its bare ones,
 * never both, so whichever reading of the source names exactly those chords is
 * the one that was rendered. `null` when neither does: the markup is stale.
 */
declare function locateLineChord(line: any, renderedChords: string[], chordIndex: number): LineChordSpan | null;
/**
 * The plain `|` bars that lead the chord starting at `chordStart` — `|[G]`,
 * `||[G]`, `| [G]` — as the range from the first of them up to the chord, or
 * `null` when none does. A repeat sign (`:|`, `|:`) is not a leading bar.
 */
declare function findLeadingBarRange(line: any, chordStart: number): {
    start: number;
    end: number;
} | null;
/**
 * `marks` as they can stand right behind `before`: a bar behind a colon would
 * be read as the end of a repeat, `:|`. In Khmer many type `:` for `ៈ`.
 */
declare function joinBar(before: string, marks: string): string;
/**
 * What one chord edit does to its source line. Pure, so the notation rules
 * are testable without a panel.
 *
 * - `change` — the chord becomes another, in the notation it was written in.
 * - `toggle-bar` — a bracketed chord gains a leading `|`, or loses the bars
 *   (and the spacing after them) that led it. A bare chord's bars are the
 *   progression's own notation and are left alone.
 * - `remove` — the chord goes; a bare one takes along the spacing that set it
 *   apart, so a progression is not left with a double gap.
 */
declare function computeLineChordEdit(line: any, span: LineChordSpan, edit: LineChordEdit): LineChordChange | null;
declare function applyPreviewControllerSectionChordEditMethods(PreviewControllerClass: any): void;
export { CHORD_PARTS_RE, INLINE_TOKEN_RE, applyPreviewControllerSectionChordEditMethods, computeLineChordEdit, findLeadingBarRange, joinBar, listBareChordSpans, listBracketChordSpans, locateLineChord, type LineChordSpan, };
