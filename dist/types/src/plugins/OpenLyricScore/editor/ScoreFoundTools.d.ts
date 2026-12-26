import type { ScoreEditorAction } from './score-editor-keys.js';
import type { ScoreNames } from './score-editor-search.js';
/**
 * What the search of the palettes finds beside them: the buttons of the
 * toolbar, of the title bar and under the paper, what their lists offer, and
 * what only a key does. Each is there by its name, with its picture and its
 * key, and a press on it is one on the thing itself. While they are there, they
 * look like that, whatever changes it.
 */
export interface ScoreFoundToolsHost {
    /** The bars whose buttons are found too. */
    listBars?(): readonly HTMLElement[];
    /** Do what a key does that has no button. */
    onAction?(action: ScoreEditorAction): void;
    /** One of them is about to be pressed … */
    onUse?(): void;
    /** … and was: `name` is what it is called, empty where it is off now. */
    onUsed?(name: string): void;
}
/** Something that fits what is searched, and how well. */
export interface ScoreFound {
    element: HTMLElement;
    /** How it is spoken of, in English. */
    name: string;
    /** The smaller, the better: see `rankScoreNames`. */
    rank: number;
}
export declare class ScoreFoundTools {
    #private;
    /** The group they are in, for the page while there is something in it. */
    readonly element: HTMLDetailsElement;
    constructor(host: ScoreFoundToolsHost);
    /**
     * Have those there that fit, the best first; `rank` says how well names do,
     * and `null` that they do not.
     */
    find(rank: (names: ScoreNames) => number | null): ScoreFound[];
    /** Nothing is searched any more, or none of them fits. */
    clear(): void;
}
