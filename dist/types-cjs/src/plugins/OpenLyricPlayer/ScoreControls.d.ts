import type { ScorePlayer } from './ScorePlayer.js';
/**
 * What the player plugin puts on the sheet music of one preview: a bar over
 * every score — play and pause, stop, the time, the speed, chords, a metronome,
 * a loop and the volume — and a cursor that follows the notes. A click on the
 * staves moves the music there. A score that is folded away has a sign beside
 * its name while it sounds.
 *
 * What is set on a bar is set on the player, for the scores of every bar; it
 * can be before any of them plays.
 *
 * The notation comes from the core (`data-ol-score-tune`) and is playable
 * whether or not it is drawn. Drawn, the score plugin marks every note with
 * its place in it (`data-ol-score-offset`), which is how the cursor finds it.
 */
export interface ScoreControlsOptions {
    /** Prefix of the ids the scores of this preview play under. */
    uid: string;
    /** The player to play through; asked for once there is a score. */
    getPlayer: () => ScorePlayer;
    /** The instrument to play on, and what to call it. */
    getInstrument: () => {
        id: ScorePlayer['instrument'];
        label: string;
    };
    /** Marks an element as a plugin's, so that exports leave it out. */
    mark: (element: HTMLElement) => void;
    /** Called before the first press on this preview plays anything. */
    onOpen?: (player: ScorePlayer) => void;
}
export declare class ScoreControls {
    #private;
    constructor(options: ScoreControlsOptions);
    /** Give every score under `root` its bar, and follow what changed on it. */
    decorate(root: HTMLElement): void;
    /** A click on the staves: move the music to the note nearest to it. */
    handleClick(event: MouseEvent): void;
    /** The picked instrument changed. */
    changeInstrument(): void;
    stop(): void;
    /** Stop, and take everything back off the preview. */
    detach(): void;
}
