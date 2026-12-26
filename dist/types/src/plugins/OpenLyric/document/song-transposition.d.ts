/**
 * The text of a song in another key: every chord, the notes, keys and chord
 * symbols of its sheet music, and the `Key` of its `Config`. All else stays as
 * it is written, and every line keeps its number.
 */
declare const BARE_CHORD_RE: RegExp;
declare const CONFIG_KEY_LINE_RE: RegExp;
interface Transposition {
    isActive: boolean;
    semitoneOffset: number;
    targetKeyText: string;
}
interface SongTextTransposition {
    /** What it does to a chord. */
    transposition: Transposition;
    /** The song's keys before and after, `''` for a song that names none. */
    fromKey: string;
    toKey: string;
    /**
     * How far the notes go, and which way. Without it they go the shorter way to
     * `toKey`. An octave moves them, though it renames no chord.
     */
    semitones?: number;
}
declare function transposeSongText(text: string, { transposition, fromKey, toKey, semitones }: SongTextTransposition): string;
/**
 * The song moved from one key to another, or `null` when that says nothing
 * about its chords: a key that is none, or major to minor.
 */
declare function moveSongToKey(text: string, fromKeyText: string, toKeyText: string): string | null;
export { BARE_CHORD_RE, CONFIG_KEY_LINE_RE, moveSongToKey, transposeSongText, type SongTextTransposition, type Transposition, };
