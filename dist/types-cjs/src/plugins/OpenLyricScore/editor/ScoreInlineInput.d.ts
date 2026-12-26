import { type ScoreTyping } from './score-typing.js';
/**
 * The box something is written in on the staff itself, by what it belongs to:
 * a word, a chord symbol, a text, the title. One box, moved from note to note:
 * it never loses the focus between two words, so a line of lyrics is typed
 * through without touching the mouse.
 *
 * It decides nothing: every key goes to whoever opened it first, and what
 * was typed is handed over when the box is left. The keyboard of a phone has no
 * keys to see: from there it is what came into the box that is handed on.
 */
/** Where on the paper, in its own pixels, the middle of the box is. */
export interface ScoreInlinePlace {
    left: number;
    middle: number;
    /**
     * The box covers nothing here, it begins at `left`: behind what is written
     * there. With no room for that, it is a row further down (`1`) or up (`-1`).
     */
    behind?: 1 | -1;
}
export interface ScoreInlineRequest extends ScoreInlinePlace {
    /** What is written here, for a screen reader. */
    label: string;
    value: string;
    /** What may be chosen instead of typed. */
    picks?: readonly string[];
    /** It may be of several lines: Shift+Enter begins the next one. */
    hasLines?: boolean;
    /** What is marked, and goes with the first letter typed; all, if not said. */
    marked?: readonly [start: number, end: number];
    /** A key pressed in the box: `true` when it was a command, not a letter. */
    onKey?(event: KeyboardEvent, value: string): boolean;
    /**
     * Something is in the box that was not there `before` — typed, pasted, or
     * put in by a keyboard that makes whole words.
     */
    onTyped?(typing: ScoreTyping, before: string): void;
    /** The box was left with something to keep: Enter, or a click elsewhere. */
    onCommit(value: string): void;
    /** The box was left by Escape, with this in it. */
    onCancel?(value: string): void;
}
export declare class ScoreInlineInput {
    #private;
    /**
     * `host` is the paper: the box is placed in its coordinates. `onInput` is
     * called whenever what is in the box changes.
     */
    constructor(host: HTMLElement, onInput?: () => void);
    /** The box that is open, or was last. */
    get element(): HTMLInputElement | HTMLTextAreaElement;
    get isOpen(): boolean;
    get value(): string;
    /** Whether the box is open on something else than it said at first. */
    get isChanged(): boolean;
    /** Whether something of the page is this box, seen or not. */
    owns(target: EventTarget | null): boolean;
    /**
     * Open the box, or — open already — take it to another note. What was in
     * it is not kept: whoever moves it has seen to that.
     */
    open(request: ScoreInlineRequest): void;
    /** Bring the box into view, where it is open. */
    reveal(): void;
    /** Move the box: the paper was drawn anew under it. */
    place({ left, middle, behind }: ScoreInlinePlace): void;
    /** Put something in where the caret is: as it is, and not as if it was typed. */
    insert(text: string): void;
    /** Close the box and keep nothing of it. */
    close(): void;
}
