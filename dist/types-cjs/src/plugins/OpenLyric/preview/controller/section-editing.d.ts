/**
 * In-preview editing of a section's lyric text.
 *
 * The pencil in each section card header (`ol-preview-fence__edit`, rendered by
 * `OLFenceDefinition.renderPreviewEditAction`) swaps that card's rendered body
 * for a textarea holding the section's *source* lines. Save writes those lines
 * back over the same source range through `replaceDocumentLineRange`, and the
 * panel re-renders from the new document text — the preview never keeps a DOM
 * mutation of its own, so the two panels and Monaco's undo stack stay in step.
 *
 * One textarea holds the whole section, for the work that goes across lines.
 * A single line is edited where it stands, by clicking it (line-editing.ts).
 *
 * The draft outlives a redraw of the panel: `syncPreviewSectionEditorState`
 * moves the open form into the new card. Opening another editor, saving the
 * file or leaving the page keeps it (edit-continuity.ts), and cancelling
 * changed text offers it back.
 *
 * The form is split: the textarea on the left, and on the right the draft
 * rendered the way the card will render it once saved — so a reader sees where
 * a chord lands over its syllable while typing the bracket. That preview is
 * rendered from the textarea on every `input`, by the same fence renderer the
 * panel uses, and its chords are clickable: a click opens the popover that
 * changes the chord or its leading bar *in the textarea*
 * (section-chord-edit.ts). On a narrow panel the two halves stack.
 *
 * Markdown panel only. The lyric/presentation panel shares these delegated
 * listeners, so every lookup here is scoped to `refs.preview`.
 */
declare const SECTION_EDITOR_HINT_TEXT = "Each line here is one line of the song.";
/** Once there are chords in the words. */
declare const SECTION_CHORDS_HINT_TEXT = "A chord like [G] stands right before its syllable. Tap it in the preview to change it.";
declare const SCORE_EDITOR_HINT_TEXT = "Sheet music in ABC notation. Use \"Insert chord\" to add a chord at the cursor, or type it in quotes before its note, like \"G\"A2.";
/** What follows ```` ```ol: ```` on a fence's opening line; `''` if it is none. */
declare function readFenceHeaderInfo(headerLine: any): string;
/**
 * The rendered body of one section, for text that is not in the document yet.
 *
 * Rendered as the whole card and then narrowed to its body, so a draft goes
 * through exactly the path a saved section does (`OLFenceDefinition
 * .renderPreview`). `headerLineNumber` is the fence's opening line: with it
 * every rendered line carries the source line it will have once saved, which
 * is how a click in the draft preview finds its line in the textarea.
 */
declare function renderSectionDraftBodyHtml({ info, bodyLines, headerLineNumber, renderOptions, }: {
    info: any;
    bodyLines: any;
    headerLineNumber: any;
    renderOptions?: {} | undefined;
}): string;
declare function applyPreviewControllerSectionEditingMethods(PreviewControllerClass: any): void;
export { SCORE_EDITOR_HINT_TEXT, SECTION_CHORDS_HINT_TEXT, SECTION_EDITOR_HINT_TEXT, applyPreviewControllerSectionEditingMethods, readFenceHeaderInfo, renderSectionDraftBodyHtml, };
