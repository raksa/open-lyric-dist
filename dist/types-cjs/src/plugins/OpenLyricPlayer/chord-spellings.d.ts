/**
 * What the name of a chord says. Tonal, the music theory the editor uses,
 * knows the usual names. Musicians write more of them, with brackets and
 * without: `C(add9)`, `Cm(maj7)`, `C7(b9,#11)`, `C6/9`. Such a name says from
 * left to right what it changes about a major chord, and is read that way.
 */
export interface ChordName {
    root: string;
    /** The note behind a slash; empty without one. */
    bass: string;
    /** Above the root, low to high, as Tonal names them: `1P`, `3m`, `5P`. */
    intervals: string[];
}
/** What the name of a chord says; `null` for a text that names none. */
export declare function readChordName(name: string): ChordName | null;
