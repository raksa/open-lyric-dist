import type { ScoreEditorSession } from './ScoreEditorSession.js';
export declare class ScoreTeller {
    #private;
    /** Out of sight; the line of status and the staves show the same. */
    readonly element: HTMLElement;
    constructor(session: ScoreEditorSession);
    /** Something changed: tell what is new, once all that is done is done. */
    follow({ isTyped }?: {
        isTyped?: boolean | undefined;
    }): void;
    /** A note value was chosen: tell which, also where it is the same again. */
    ask(): void;
    /** Tell nothing any more. */
    end(): void;
}
