/**
 * Lyrics from anywhere, as a song.
 *
 * What a person pastes comes from a message, a hymnal, a chord site, a ChordPro
 * file or a licence library. It has no notation, but it has habits: a title
 * first, an empty line between the parts, "Chorus" or "1." above them, chords
 * in a row over the words. This reads those. `plain-text-import.ts` is for the
 * other case: text that "Copy as Text" wrote.
 *
 * It is a reading, and it can be wrong. So nothing the person pasted is left
 * out: what is neither a part nor a detail of the song goes below it, as text.
 */
interface PastedLyricsOptions {
    /** The locale the words are in, when an attached language knows it. */
    locale?: string;
    /** What that language calls things: `Verse`, `Title`, `Key` … → its word. */
    labels?: Readonly<Record<string, string>>;
    /** What the song is called when the text does not say. */
    title?: string;
}
interface PastedSong {
    lines: string[];
    hasTitle: boolean;
}
/** The song in a pasted text, or `null` when there is nothing in it. */
declare function readPastedLyrics(pasted: string, options?: PastedLyricsOptions): PastedSong | null;
export { readPastedLyrics };
export type { PastedLyricsOptions, PastedSong };
