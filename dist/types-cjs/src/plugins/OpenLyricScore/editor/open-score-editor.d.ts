import { type ScoreEditorRequest } from '../../OpenLyric/preview/score-editor-bridge.js';
import { ScoreEditorSession } from './ScoreEditorSession.js';
import { ScorePaper } from './ScorePaper.js';
export declare class ScoreEditorDialog {
    #private;
    /** Settles once the popup is closed, with whether the score was applied. */
    readonly done: Promise<boolean>;
    constructor(request: ScoreEditorRequest);
    /** What the editor knows of the score: the lines, the selection, the mode. */
    get session(): ScoreEditorSession;
    /** The staves, and where on the page each note of them is. */
    get paper(): ScorePaper;
    /** The popup itself. */
    get element(): HTMLDialogElement;
    /** Settles once the score can be drawn, and is; `false` where it cannot. */
    get ready(): Promise<boolean>;
    /** Put the popup on the page and show it; the score is drawn once it can be. */
    open(): void;
}
/**
 * Open the score editor on the lines of a `Score` fence. Settles once it is
 * closed: `true` when the score was written back.
 */
export declare function openScoreEditorDialog(request: ScoreEditorRequest): Promise<boolean>;
