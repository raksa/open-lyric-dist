import type { ScoreEditorSound } from '../../OpenLyric/preview/score-editor-bridge.js';
/**
 * Playing the score that is being edited: play and pause, back to the start,
 * round and round, over all of it or what is selected, a metronome, the chord
 * symbols, slower or faster — through the sound a page with a player hands over
 * (`score-editor-bridge.ts`). It says which notes sound, for the paper to show,
 * and goes on with the tune as it is edited.
 *
 * The score plays under a name of its own, so the players of the page's
 * `Score` cards neither follow it nor are followed.
 */
/** The name the editor's score is played under. */
export declare const SCORE_EDITOR_SCORE_ID = "ol-score-editor";
export interface ScoreTransportHost {
    /** The tune as the paper has drawn it; empty while there is none. */
    getTune(): string;
    /** Where in that tune to start: the selected note, or `null` for the top. */
    getStart(): number | null;
    /** The places of all that a loop goes over; none for the whole tune. */
    getPassage(): readonly number[];
    /** Whether the score has chord symbols, to be strummed or not. */
    hasChords(): boolean;
    /** The music begins, or goes on, because someone asked for it. */
    onPlay?(): void;
    /**
     * The places of the tune that sound now, and which of them begin just now;
     * `null` when nothing plays.
     */
    onSounding(places: readonly number[] | null, starting?: readonly number[]): void;
    /** The score was to play, and its sound could not be had. */
    onFailed?(): void;
}
export declare class ScoreTransport {
    #private;
    readonly element: HTMLElement;
    constructor(sound: ScoreEditorSound, host: ScoreTransportHost);
    /** Whether the editor's score is the one loading, playing or waiting. */
    get isActive(): boolean;
    get isPlaying(): boolean;
    /**
     * Play, from the selected note; playing, pause; paused, go on — or from the
     * note that was selected since.
     */
    toggle(): void;
    /** Stop, and go back to the start. */
    stop(): void;
    /** Something else is selected: a loop goes over that from its next round. */
    select(): void;
    /**
     * The paper was drawn anew: what plays goes on with the tune as it is now,
     * and the times of its notes are read again.
     */
    refresh(): void;
    /** Go to a place of the tune while it plays or waits; `false` otherwise. */
    seekTo(place: number | null): boolean;
    /** Let notes be heard as they are written — not over a score that plays. */
    audition(midi: readonly number[]): void;
    /** Stop what the editor plays, and hear of nothing any more. */
    destroy(): void;
}
