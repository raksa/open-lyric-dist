/**
 * The piano of the score editor: the keys of a real one to write notes with,
 * where there is no keyboard to type them on. A key writes its note; with
 * “Add to the chord” on, it is struck together with the selected note. What
 * there is no room for is scrolled to: the keys that are selected are in sight.
 *
 * For whoever goes through the popup with the keyboard it is one stop, and the
 * arrows go from key to key inside it.
 */
/** A0 to C8. */
export declare const SCORE_PIANO_LOWEST = 21;
export declare const SCORE_PIANO_HIGHEST = 108;
export declare class ScorePiano {
    #private;
    readonly element: HTMLElement;
    constructor(onKey: (midi: number, isAdded: boolean) => void);
    /** Whether a key adds its note to the selected one. */
    get isChord(): boolean;
    /** Mark the keys of the notes that are selected, and have one in sight. */
    show(midi: readonly number[]): void;
    /** Bring a key to the middle of what is seen of the keys, and Tab to it. */
    reveal(midi: number): void;
}
