import { type ScoreWordPlace, type ScoreWordSign } from '../../OpenLyric/domain/score/score-edit-words.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
export declare class ScoreWordsForm {
    #private;
    /** Whose words, which verse, and the words. */
    readonly singer: HTMLSelectElement;
    readonly verse: HTMLSelectElement;
    readonly words: HTMLTextAreaElement;
    /** Parts the words of a language that has no blanks between them. */
    readonly part: HTMLButtonElement;
    constructor(session: ScoreEditorSession, syllablePatterns?: readonly RegExp[]);
    /** The score or the selection changed: show the words there are now. */
    sync(): void;
    /** Give the box the lines its words take, within its bounds. */
    fit(): void;
    /**
     * A sign of the words that is pressed, not typed, goes in at the caret, as if
     * it was. `false` where the box has not the focus.
     */
    typeSign(sign: ScoreWordSign): boolean;
    /** Part the words in the box, as if they were typed so: one step back undoes it. */
    partWords(): void;
    /** Mark some of the words, in the box that has the focus. */
    mark({ line, start, end }: ScoreWordPlace): void;
}
