/**
 * The boxes of the panel that say what is written on the score: a title, a
 * time signature, the chord over the selected note.
 *
 * What is typed in one is written when the box is left — by a press anywhere
 * else, by Enter, by Apply — and so where it was read from: the next note is
 * selected only after that. What the score does not take stays in the box, and
 * is marked, for whoever typed it to put right.
 */
export type ScoreBox = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
/** One thing the score says, in one box or in several: a tempo has three. */
export interface ScoreBoxField {
    /** The boxes, the one to go to first in front. */
    boxes: readonly ScoreBox[];
    /** What the score says now, a text for each of them. */
    read(): readonly string[];
    /** Write what they say; `false` where the score does not take it. */
    write(values: readonly string[]): boolean;
    /**
     * Whether they say something yet, next to what the score `said`: a beat
     * without a number of them does not. All do, if this is left out. With
     * `isAsked` they are to be written now, by Enter or the button next to them;
     * whoever only left the box may go on to the next one.
     */
    isWhole?(values: readonly string[], said: readonly string[], isAsked: boolean): boolean;
    /** Enter begins another line in it; it does not write what there is. */
    isLong?: boolean;
}
export declare class ScoreBoxes {
    #private;
    add(field: ScoreBoxField): void;
    /** The field a box belongs to; `undefined` for what is none of these. */
    fieldOf(target: EventTarget | null): ScoreBoxField | undefined;
    /** The first field with something typed that is not on the score. */
    get pending(): ScoreBoxField | null;
    /**
     * Have the boxes say what the score says. With `isMoved`, something else is
     * selected than when they were read last.
     */
    sync(isMoved: boolean): void;
    /** Something is typed: the box grows with it, and is no longer wrong. */
    typed(target: EventTarget | null): void;
    /** Whether something is typed in a field that Enter in it would write. */
    isTyped(field: ScoreBoxField): boolean;
    /**
     * Write what is typed in a field, or in all of them. One that is named is
     * meant — unless it was only left: not `isAsked`. `false` where the score does
     * not take something of it.
     */
    commit(fields?: readonly ScoreBoxField[], { isAsked }?: {
        isAsked?: boolean | undefined;
    }): boolean;
    /**
     * What a field says is written: its boxes say what the score says. Or, not
     * `isDone`, the score did not take it, and they are marked.
     */
    settle(field: ScoreBoxField, isDone: boolean): void;
    /** Write what is typed in the boxes of many lines, also while one is in use. */
    commitLong(): boolean;
    /** Forget what is typed in a field: its boxes say what the score says. */
    reset({ boxes }: ScoreBoxField): void;
}
