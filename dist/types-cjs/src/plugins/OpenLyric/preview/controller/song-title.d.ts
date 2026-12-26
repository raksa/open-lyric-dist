import { type TextSource } from './text-source.js';
/**
 * The title of a song stands on its page twice: in `Config`, where the song
 * view, the exports and the file name have it from, and mostly as the heading
 * above it, too. To whoever edits the page that is one title. So while both say
 * the same, a change of one is written to the other in the same edit.
 */
interface LineEdit {
    start: number;
    end: number;
    nextLines: string[];
}
/** A title as it reads: its word breaks and the marks of bold are not seen. */
declare function readTitle(text: string): string;
declare function isHeading({ style }: TextSource): boolean;
/**
 * The edit of the `Title`, `from` one `to` another, that changes the heading
 * above the song as well; `null` when none says the same.
 */
declare function addTitleHeading(markdown: string, edit: LineEdit, from: string, to: string): LineEdit | null;
/**
 * The edit of a heading, `from` one text `to` another, that changes the `Title`
 * of the song below it as well; `null` when that says something else.
 */
declare function addSongTitle(markdown: string, edit: LineEdit, from: TextSource, to: TextSource): LineEdit | null;
export { addSongTitle, addTitleHeading, isHeading, readTitle };
