/**
 * A MIDI keyboard for the score editor, through Web MIDI. The browser asks
 * the person for leave the first time; the editor only asks the browser when
 * its MIDI button is pressed, and shows no such button where there is no Web
 * MIDI at all.
 */
export interface ScoreMidiInput {
    /** How many keyboards are heard now. */
    readonly inputs: number;
    /** Stop hearing them. */
    close(): void;
}
/** Whether this browser can hear a MIDI keyboard at all. */
export declare function hasScoreMidi(): boolean;
/**
 * Hear the MIDI keyboards: `onNote` for every key that goes down, with
 * whether another one is held — a chord is played as one key after another
 * without letting go. `onInputs` says how many keyboards there are, now and
 * whenever one is plugged in or out. Rejects where the person says no.
 */
export declare function openScoreMidi(onNote: (midi: number, isAdded: boolean) => void, onInputs?: (count: number) => void): Promise<ScoreMidiInput>;
