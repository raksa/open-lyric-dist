import type { ScoreWordPlace, ScoreWordSign } from '../../OpenLyric/domain/score/score-edit-words.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
import { type ScorePaletteSearchHost } from './ScorePaletteSearch.js';
import { type ScoreEditorCommand } from './score-editor-items.js';
export interface ScoreEditorPalettesHost extends Pick<ScorePaletteSearchHost, 'listBars' | 'onAction' | 'searchLanguage'> {
    /** Something is put on the score now: what is being typed there goes first. */
    onUse?(): void;
    /**
     * Something was put on the score, by a press or with Enter: `name` is what
     * the sign is called, empty where it was taken away or has no name,
     * `command` what a button did, and `isChanged` whether the score is another
     * for it.
     */
    onUsed?(name: string, command?: ScoreEditorCommand, isChanged?: boolean): void;
    /** What stands in the boxes is not what the score says any more, or is again. */
    onTyped?(): void;
    /** Whether it was a finger that pressed something last. */
    isTouch?(): boolean;
    /**
     * A sign of the words, for the one that is being typed on the staff. `false`
     * where none is: it goes to the word of the selected note.
     */
    onSign?(sign: ScoreWordSign): boolean;
    /** What parts words of the languages of the page that have no blanks. */
    syllablePatterns?: readonly RegExp[];
}
export declare class ScoreEditorPalettes {
    #private;
    readonly element: HTMLElement;
    constructor(session: ScoreEditorSession, host?: ScoreEditorPalettesHost);
    /** Something is typed that is not on the score yet. */
    get isPending(): boolean;
    /** Write what is typed in the boxes; `false` where the score takes it not. */
    commit(): boolean;
    /** Write what is typed in the boxes that take many lines: a whole verse. */
    commitLong(): void;
    /** Escape in a box: it says what the score says again. */
    reset(box: Element | null): void;
    /** Go to what was typed and not taken, the first of it, and say why. */
    showPending(): void;
    /** The score or the selection changed: show what is so now. */
    sync(): void;
    /** Open a group, and bring it into view. */
    open(id: string): void;
    /**
     * Open a group and go to one of its boxes, to write there — or, in a group
     * of buttons, to the one that is pressed.
     */
    edit(id: string, role?: string): void;
    /** Go to the search: what is typed there now goes over what there is. */
    goToSearch(): void;
    /** Go to words in the box for them, and mark them. */
    showWords(place: ScoreWordPlace): void;
    /** What the key for it does: as many bars more as its button would insert. */
    insertBars(): void;
}
