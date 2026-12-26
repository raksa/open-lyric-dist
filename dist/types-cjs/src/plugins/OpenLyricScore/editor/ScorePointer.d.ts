import { type ScoreTextPoint, type ScoreTextSign } from '../../OpenLyric/domain/score/score-edit-text-places.js';
import type { ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
import type { ScorePaper, ScorePaperPick } from './ScorePaper.js';
import { type ScorePaperSign } from './score-paper-signs.js';
/**
 * The pointer on the paper of the score editor. A press means what is under
 * it. A mouse or a pen that is drawn on from a note moves the note up or down,
 * and from a text by a note that text to any place; from anywhere else, it
 * draws a box around the notes that are to be selected.
 * While notes are written, one that is not there yet goes with it, and is
 * written where the button is let go of.
 *
 * A finger scrolls the paper. Held for a moment first, it does what the others
 * do: the note goes with it until it is let go of, and its name stands over
 * the finger, which hides the staff. Two fingers draw the score larger or
 * smaller, as the wheel of a mouse does with Ctrl held.
 */
/** What there is at a place of the paper, by what is being done to the score. */
export interface ScorePointed {
    /** What is written there, where that is meant and no note. */
    sign: ScorePaperSign | null;
    /** The note or the rest; where words are written, a note to sing one on. */
    pick: ScorePaperPick | null;
    /** While selecting: a note or a rest of the bar the place is in. */
    bar: number | null;
    /** Writing notes: the line or space behind the last one, and its voice. */
    end: {
        staff: number;
        step: number;
        voice: string;
    } | null;
}
/** A press on one place of the paper, with what was to be seen there. */
export interface ScorePress extends ScorePointed {
    x: number;
    y: number;
    isShift: boolean;
    /** With Ctrl held, or ⌘ on a Mac. */
    isCommand: boolean;
    /** When it was made, in milliseconds: the page may be late in hearing of it. */
    time: number;
}
export interface ScorePointerHost {
    /** Whether something on the paper takes its own presses: a box to type in. */
    isApart(target: EventTarget | null): boolean;
    /** Something is about to be done: what is typed in such a box comes first. */
    onUse(): void;
    /** One place was pressed. */
    onTap(press: ScorePress): void;
    /** A note was moved so many lines and spaces. */
    onMoved(pick: ScorePaperPick, steps: number): void;
    /** A text by a note was moved so many points. */
    onTextMoved(sign: ScoreTextSign, by: ScoreTextPoint): void;
    /** A finger slid on at once from a note that could be moved: that scrolls. */
    onSlid(): void;
    /**
     * A box was drawn around these, to select them, or — `isAdded` — them too.
     * It may have begun on something that is written there.
     */
    onFramed(indexes: readonly number[], isAdded: boolean, from: ScoreSign | null): void;
    /** The score should be drawn so many times as large. */
    onZoom(scale: number): void;
    /** The score should be drawn a step larger (`1`) or smaller. */
    onZoomStep(direction: 1 | -1): void;
}
export declare class ScorePointer {
    #private;
    /** The name of the note that goes with the pointer. */
    readonly tag: HTMLElement;
    constructor(session: ScoreEditorSession, paper: ScorePaper, stage: HTMLElement, host: ScorePointerHost);
    /** Whether something is pressed right now, and may be dragged. */
    get isPressing(): boolean;
    /** Let go of what is pressed: nothing comes of it. */
    drop(): void;
}
