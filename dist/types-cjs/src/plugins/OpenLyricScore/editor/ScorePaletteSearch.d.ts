import { type ScoreFoundToolsHost } from './ScoreFoundTools.js';
import { type ScoreSearchLanguage } from './score-editor-search.js';
/**
 * Finding a thing in the palettes by what it is called: in the language they
 * are shown in, in English, or as another program calls it. While something is
 * searched, only what fits is there to be seen, with its groups open and what
 * fits best in front — and what of the toolbar and the other bars does.
 */
/** Something that can be found: a button, or a box with its name. */
export interface ScoreFindable {
    element: HTMLElement;
    group: HTMLDetailsElement;
    /** What names it on the page, where that is not the element itself. */
    label?: HTMLElement;
    /** What it is called in English, now; the first is how it is spoken of. */
    names: readonly string[];
    /** What the index has for it, a name each. */
    others: readonly string[];
    /** Further words that may be meant by it. */
    words: string;
}
export interface ScorePaletteSearchHost extends ScoreFoundToolsHost {
    /** What the language of the page has for searching in it. */
    searchLanguage?: ScoreSearchLanguage;
    /** What is searched, word by word, before anything is looked for. */
    onSearch?(words: readonly string[]): void;
}
export declare class ScorePaletteSearch {
    #private;
    /** The box, and what is said of what was found. */
    readonly element: HTMLElement;
    readonly box: HTMLInputElement;
    constructor(findables: readonly ScoreFindable[], host?: ScorePaletteSearchHost);
    /** Whether some of the palettes are out of sight for a search. */
    get isActive(): boolean;
    /** Where Enter goes: to the first of what was found that is of use now. */
    get first(): HTMLElement | null;
    /** Empty the box: every group is there again, as it was. */
    clear(): void;
}
