import type { ScorePlace } from '../../OpenLyric/domain/score/score-edit.js';
/**
 * The notation itself, in the popup: the text Apply would write, to read and
 * to change. Whatever the notation can say and no button writes is written
 * here, and so is what the editor cannot read put right.
 *
 * A text area cannot mark a part of its text. So the text is there twice, one
 * over the other in the same letters: below, a drawing of it with what is
 * selected and what the checker objects to; on top, a text area whose own
 * letters are clear, which takes the typing. It holds no text of its own: what
 * is typed goes to the session at once, and what the session has is shown.
 */
/** A part of a line of the text; `end` is exclusive. */
export interface ScoreSourceRange {
    line: number;
    start: number;
    end: number;
}
export interface ScoreSourceHooks {
    /**
     * The text was changed. `isContinued` says that the change goes on from the
     * one before it, as the next letter of a word does.
     */
    onInput(lines: string[], caret: ScorePlace, isContinued: boolean): void;
    /** The caret was put somewhere else in the text. */
    onCaret(caret: ScorePlace): void;
    /** Undo (`-1`) or redo was asked for: the steps are the session's. */
    onHistory(direction: 1 | -1): void;
}
export declare class ScoreSourcePane {
    #private;
    /** The drawer: the drawing of the text with the text area over it. */
    readonly element: HTMLElement;
    constructor(hooks: ScoreSourceHooks);
    /** Whether the text is being written. */
    get hasFocus(): boolean;
    /** Show the text, with one part of it marked and others objected to. */
    show(lines: readonly string[], marked: ScoreSourceRange | null, problems?: readonly ScoreSourceRange[]): void;
    /** Go to a part of the text, to write there. */
    goTo(range: ScoreSourceRange): void;
}
