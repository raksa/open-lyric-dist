/**
 * Starting a song from a blank markdown preview.
 *
 * A document with nothing in it renders as one card with a "Type the words"
 * control (`OLConfig.renderPreviewEmptyDocument`). Pressing it writes the
 * smallest song the language accepts — a `Config` fence with every required
 * field filled, and the first section its `Structure` names — and opens the
 * `Title` editor with the placeholder selected, so the reader's first
 * keystroke is their song's title.
 *
 * The write is a text edit through `replaceDocumentLineRange`, never a DOM
 * mutation, so the panels, the text panel and the undo stack stay in step: one
 * press is one undo step. The document is re-read at press time and the write
 * is refused unless it is still blank, so a card a re-render left behind can
 * never overwrite a song.
 *
 * A page that has text but no section is the other place without a song. The
 * same card stands below its text (`syncPreviewStartCard`), and the song is
 * written there. Text that reads as lyrics can become the song itself.
 *
 * Markdown panel only — the lyric/presentation panel shares the delegated
 * listeners, so every lookup here is scoped to `refs.preview`.
 */
/** A song that was in no file when something else took its place. */
interface KeptSong {
    title: string;
    /** When that was. */
    note: string;
    open: () => void;
}
/**
 * The whole document "Type the words" writes, as lines, or `null` when the
 * language has no `Config` definition to build it from.
 *
 * Both halves come from the `Config` fence definition, which is what keeps its
 * `- Structure:` step and the section written beside it naming the same part.
 */
declare function buildStarterDocumentLines(title?: string, locale?: string, translate?: (label: string) => string): string[] | null;
declare function isBlankDocument(markdown: any): boolean;
/** How many lines the blank document has — the range the starter replaces. */
declare function countDocumentLines(markdown: any): number;
/** The lines a song is written over, and what goes before it there. */
interface SongPlace {
    startLine: number;
    endLine: number;
    lead: string[];
    /** The heading above it, which names the song when nothing else does. */
    title: string;
}
/** Over a blank page, or below a page of text; `null` where a song is. */
declare function findSongPlace(markdown: any): SongPlace | null;
declare function applyPreviewControllerSongStartingMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerSongStartingMethods, buildStarterDocumentLines, countDocumentLines, findSongPlace, isBlankDocument, };
export type { KeptSong };
