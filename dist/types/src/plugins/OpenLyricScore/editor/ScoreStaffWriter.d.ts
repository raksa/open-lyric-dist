import { type ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import { type ScoreWordSign } from '../../OpenLyric/domain/score/score-edit-words.js';
import { type ScoreEvent } from '../../OpenLyric/domain/score/score-walk.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
import type { ScorePaper } from './ScorePaper.js';
export interface ScoreStaffWriterHost {
    /** The writing is done: the staff is to have the keys. */
    onLeave(): void;
    /** What stands in the box is not what the score says any more, or is again. */
    onTyped(): void;
}
/** Whether an event is a note: something to sing a word on. */
export declare const isSungScoreEvent: (event: ScoreEvent | null | undefined) => boolean;
export declare class ScoreStaffWriter {
    #private;
    constructor(session: ScoreEditorSession, paper: ScorePaper, host: ScoreStaffWriterHost);
    get isOpen(): boolean;
    /** Something is typed that is not in the score yet, and will be. */
    get isPending(): boolean;
    /** Whether a press on something of the page is one in the box. */
    owns(target: EventTarget | null): boolean;
    /** The staves were drawn anew, or something else is selected: follow. */
    place(): void;
    /** Bring the box into what can be seen: a phone's keyboard took some of it. */
    reveal(): void;
    /** Close the box, and keep nothing that is in it. */
    close(): void;
    /** Keep what is typed in the box, and close it. */
    commit(): void;
    /**
     * Open the box under the selected note, on the word that is there. With
     * `isGoingOn`, the word is still being typed; with `isBehind`, no note is left
     * behind it, and the box is behind the word.
     */
    openWords({ isGoingOn, isBehind }?: {
        isGoingOn?: boolean | undefined;
        isBehind?: boolean | undefined;
    }): void;
    /**
     * Open the box over what is selected, on the chord symbol that is there; with
     * `isBehind`, behind it: no note is left for another.
     */
    openChord({ isBehind }?: {
        isBehind?: boolean | undefined;
    }): void;
    /**
     * Open the box on something that is written on the score. `false` for what
     * says nothing, and for what is not drawn.
     */
    openSign(sign: ScoreSign): boolean;
    /**
     * A sign of the words that is pressed, not typed, goes into the box as if it
     * was: `false` where that is not open under a note.
     */
    typeSign(sign: ScoreWordSign): boolean;
}
