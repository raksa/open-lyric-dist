import type { ScoreEditorSession } from './ScoreEditorSession.js';
export declare class ScoreKeyBuilder {
    #private;
    readonly element: HTMLElement;
    /** A letter, by its step above C, is to have another sign: that is `press`. */
    constructor(session: ScoreEditorSession, press: (step: number, alteration: number) => void);
    /** Draw the signs, once the engraver is there to draw them. */
    drawGlyphs(): void;
    /** The score or the selection changed: show the signature that is there now. */
    sync(): void;
}
