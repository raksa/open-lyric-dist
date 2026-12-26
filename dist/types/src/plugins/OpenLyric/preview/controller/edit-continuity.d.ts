/**
 * What a reader is in the middle of outlives a redraw of the markdown panel.
 *
 * Every edit is a text edit after which the panel renders again from the text,
 * so the markup under the reader's hand is replaced all the time. This module
 * keeps three things across that:
 *
 * - **the place** — scroll position, of the song and of a strumming pattern
 *   wider than its card, folded cards, and focus, which goes back to the same
 *   control in the new markup;
 * - **open editors** — the form *element* is moved into the new markup (each
 *   editor's own `sync…State` does that), so its text, caret and native undo
 *   are untouched;
 * - **typed text** — a one-line field is kept when the reader taps something
 *   else, a section's text box before another editor opens, and both before
 *   anything reads the document for the outside: Save, download, share,
 *   export, and leaving the page.
 *
 * Markdown panel only.
 */
/** How a control is found again once a redraw has replaced it. */
interface PreviewControlLocator {
    cardId: string;
    selector: string;
    identity: string;
    ordinal: number;
}
/** What holds the song itself: the panel, or the component a host put in it. */
declare function getPreviewPage(): HTMLElement | null;
/** The grids of the strumming patterns: a wide one scrolls sideways by itself. */
declare function listPatternGrids(): HTMLElement[];
/**
 * A name for one card that a redraw does not change: its id, and which of the
 * cards with that id it is — a song may hold two sections of one name, and
 * text typed in the second must never land in the first.
 */
declare function getPreviewCardKey(card: Element | null): string;
declare function findPreviewCard(key: string): HTMLElement | null;
/** Describe the control `element` is in, so that a redraw can be survived. */
declare function locatePreviewControl(element: Element | null): PreviewControlLocator | null;
/** The same control in the panel as it is now, or `null` when it is gone. */
declare function findPreviewControl(locator: PreviewControlLocator | null): HTMLElement | null;
declare function applyPreviewControllerEditContinuityMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerEditContinuityMethods, findPreviewCard, findPreviewControl, getPreviewCardKey, getPreviewPage, listPatternGrids, locatePreviewControl, };
