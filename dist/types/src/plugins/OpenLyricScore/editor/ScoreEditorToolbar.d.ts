import { type ScoreEditorSession } from './ScoreEditorSession.js';
import { type ScoreEditorAction } from './score-editor-keys.js';
export declare class ScoreEditorToolbar {
    #private;
    readonly element: HTMLElement;
    /**
     * `act` does what a button asks for, as it does what a key asks for.
     * `onChosen` is called when a list was chosen from, not when the keys go
     * through it.
     */
    constructor(session: ScoreEditorSession, act: (action: ScoreEditorAction) => void, onChosen?: () => void);
    /** The window is narrow, and only a part of this in sight, or it is not. */
    fit(isNarrow: boolean): void;
    /** Draw the signs on the buttons: the engraver is there now. */
    drawGlyphs(): void;
    /** The score, the selection or the mode changed: show what is so now. */
    sync(): void;
}
