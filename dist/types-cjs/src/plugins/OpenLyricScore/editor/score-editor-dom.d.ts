import type { ScoreGlyphSpec } from './score-editor-items.js';
import type { ScoreStatusPiece } from './score-editor-status.js';
/**
 * What the parts of the score editor are built from: an element of the
 * editor's own block, a button that says what it does, and the small pictures
 * that are not signs of music — those the engraver draws (`score-glyphs.ts`).
 *
 * All the text here is English, the language the labels of a language plugin
 * are keyed by; the preview the editor opens in translates it in place.
 */
export declare const SCORE_EDITOR_BLOCK = "ol-score-editor";
declare const ICONS: {
    readonly undo: "<path d=\"M5.5 2.5 2 6l3.5 3.5M2 6h7.25a3.75 3.75 0 0 1 0 7.5H6.5\"/>";
    readonly redo: "<path d=\"M10.5 2.5 14 6l-3.5 3.5M14 6H6.75a3.75 3.75 0 0 0 0 7.5H9.5\"/>";
    readonly play: "<path class=\"is-solid\" d=\"M4.5 2.75v10.5l8.5-5.25z\"/>";
    readonly pause: "<path class=\"is-solid\" d=\"M4 3h3v10H4zM9 3h3v10H9z\"/>";
    readonly stop: "<path class=\"is-solid\" d=\"M3.5 3.5h9v9h-9z\"/>";
    readonly loop: "<path d=\"M3 7.5A5 5 0 0 1 12 5l1.25 1.25M13.25 2.75v3.5h-3.5M13 8.5A5 5 0 0 1 4 11l-1.25-1.25M2.75 13.25v-3.5h3.5\"/>";
    readonly metronome: "<path d=\"M6 2.5h4l2.5 11h-9zM8 10.5l3.75-6.75M5.25 10.5h5.5\"/>";
    readonly chords: "<path d=\"M6 12V3.5l7.25-1.5v8.5\"/><circle class=\"is-solid\" cx=\"4.25\" cy=\"12\" r=\"1.75\"/><circle class=\"is-solid\" cx=\"11.5\" cy=\"10.5\" r=\"1.75\"/>";
    readonly 'step-up': "<path d=\"M2.5 13h11M8 10V3.25M4.75 6.5 8 3.25l3.25 3.25\"/>";
    readonly 'step-down': "<path d=\"M2.5 3h11M8 6v6.75M4.75 9.5 8 12.75l3.25-3.25\"/>";
    readonly up: "<path d=\"M4 9.75 8 5.75l4 4\"/>";
    readonly down: "<path d=\"M4 6.25l4 4 4-4\"/>";
    readonly 'octave-up': "<path d=\"M4 7.75 8 3.75l4 4M4 12.25l4-4 4 4\"/>";
    readonly 'octave-down': "<path d=\"M4 3.75l4 4 4-4M4 8.25l4 4 4-4\"/>";
    readonly repitch: "<ellipse class=\"is-solid\" cx=\"4.6\" cy=\"12\" rx=\"2.1\" ry=\"1.6\"/><path d=\"M6.5 11.75V3.5M11.75 3.75v8.5M9.75 5.75l2-2 2 2M9.75 10.25l2 2 2-2\"/>";
    readonly clear: "<path d=\"M6 3.5h7.5v9H6L2 8zM8.25 6.25l3.5 3.5M11.75 6.25l-3.5 3.5\"/>";
    readonly tie: "<ellipse class=\"is-solid\" cx=\"4\" cy=\"6.5\" rx=\"2.1\" ry=\"1.6\"/><ellipse class=\"is-solid\" cx=\"12\" cy=\"6.5\" rx=\"2.1\" ry=\"1.6\"/><path d=\"M4 10.5q4 3.5 8 0\"/>";
    readonly slur: "<ellipse class=\"is-solid\" cx=\"4\" cy=\"11.5\" rx=\"2.1\" ry=\"1.6\"/><ellipse class=\"is-solid\" cx=\"12\" cy=\"8\" rx=\"2.1\" ry=\"1.6\"/><path d=\"M3.5 8q2.5-6 9-3.5\"/>";
    readonly beam: "<ellipse class=\"is-solid\" cx=\"3.4\" cy=\"12\" rx=\"2\" ry=\"1.5\"/><ellipse class=\"is-solid\" cx=\"10.9\" cy=\"10.5\" rx=\"2\" ry=\"1.5\"/><path d=\"M5 11.75V4.5M12.5 10.25V3\"/><path class=\"is-solid\" d=\"M4.2 3.9l9.1-1.8v2.2l-9.1 1.8z\"/>";
    readonly grace: "<ellipse class=\"is-solid\" cx=\"3.6\" cy=\"9.6\" rx=\"1.5\" ry=\"1.15\"/><path d=\"M4.9 9.4V4l2.3 1.5M2.3 7.6l4.9-3.2\"/><ellipse class=\"is-solid\" cx=\"10.9\" cy=\"12\" rx=\"2.1\" ry=\"1.6\"/><path d=\"M12.75 11.75V3.25\"/>";
    readonly range: "<path d=\"M4.5 2.5h-2v11h2M11.5 2.5h2v11h-2\"/><ellipse class=\"is-solid\" cx=\"5.9\" cy=\"9.75\" rx=\"1.5\" ry=\"1.15\"/><ellipse class=\"is-solid\" cx=\"10.1\" cy=\"8.25\" rx=\"1.5\" ry=\"1.15\"/><path d=\"M7.2 9.5V4.5M11.4 8V4\"/>";
    readonly copy: "<path d=\"M5.5 5.5h7.5v8H5.5zM3 10.5v-8h7.5\"/>";
    readonly cut: "<path d=\"M4 4l8 8M12 4l-8 8\"/><circle cx=\"3.75\" cy=\"12.25\" r=\"1.75\"/><circle cx=\"12.25\" cy=\"12.25\" r=\"1.75\"/>";
    readonly paste: "<path d=\"M5.5 3.5H3.5v10h9v-10h-2M5.5 2.5h5v2.5h-5z\"/>";
    readonly 'span-shorter': "<path d=\"M2 7.25q4-5.5 8 0M13.5 11.5H6.75M9.25 9l-2.5 2.5 2.5 2.5\"/>";
    readonly 'span-longer': "<path d=\"M2 7.25q4-5.5 8 0M6 11.5h6.75M10.25 9l2.5 2.5-2.5 2.5\"/>";
    readonly 'zoom-in': "<path d=\"M3 8h10M8 3v10\"/>";
    readonly 'zoom-out': "<path d=\"M3 8h10\"/>";
};
export type ScoreEditorIcon = keyof typeof ICONS;
/** An element of the editor: `name` is its part of the block. */
export declare function createScorePart<K extends keyof HTMLElementTagNameMap = 'div'>(name: string, tag?: K, attributes?: Record<string, string>): HTMLElementTagNameMap[K];
/** One thing the line of status says, for its translation to find the words. */
export declare function createScoreStatusPiece({ text, value, says, }: ScoreStatusPiece): HTMLElement;
/** Several of them, as they are read out: `C5, Quarter note, Bar 1, beat 1`. */
export declare const createScoreStatusPieces: (pieces: readonly ScoreStatusPiece[]) => (string | HTMLElement)[];
export declare function createScoreIcon(name: ScoreEditorIcon): SVGSVGElement;
export interface ScoreButtonOptions {
    /** What it does: the tooltip, and what a screen reader says. */
    label: string;
    /** Words to show; a button with none shows its icon or its sign. */
    text?: string;
    icon?: ScoreEditorIcon;
    /** A sign of music, and what stands for it where it cannot be drawn. */
    glyph?: ScoreGlyphSpec;
    glyphText?: string;
    /** That text stands for no sign: it is all there ever is on the button. */
    isWorded?: boolean;
    /** `data-*` attributes: how the editor knows the button when it is pressed. */
    data?: Record<string, string>;
    /** Further parts of the block it is styled as: `cell`, `button--primary`. */
    parts?: readonly string[];
    /** A button that is on or off says so; leave it out for one that is neither. */
    isPressed?: boolean;
    /** The keys that do the same, as `aria-keyshortcuts` writes them. */
    keys?: string;
}
/** Keys as they are called: `Control+ArrowUp` is Ctrl and an arrow. */
export declare const formatScoreKeys: (keys: string) => string;
/**
 * Say what a button does: to a pointer that rests on it, with the keys that do
 * the same, and to a reader of the screen, which knows those by themselves.
 * The words that stand on it are its name, for whoever speaks of what is seen,
 * or to it: what it does is told besides. Only where the same word is on
 * several, `Set: Tempo`, the name says which it is.
 */
export declare function nameScoreButton(button: HTMLElement, label: string, words?: string): void;
/** What a button does, as it was named: more than what stands on it. */
export declare const readScoreButtonLabel: (button: Element) => string;
export declare function createScoreButton(options: ScoreButtonOptions): HTMLButtonElement;
/** A box to tick, and what it is for beside it. */
export declare function createScoreSwitch(label: string, role: string): {
    field: HTMLElement;
    box: HTMLInputElement;
};
/** Say whether a button that is on or off is on. */
export declare function setScorePressed(button: Element | null | undefined, isPressed: boolean): void;
/** For a box whose letters are not words: a phone is to leave them alone. */
export declare const AS_TYPED: Readonly<Record<string, string>>;
/** A box for one line. `role` is what the editor knows it by. */
export declare function createScoreInput(label: string, role: string, { example, isNumber, isAsTyped }?: {
    example?: string | undefined;
    isNumber?: boolean | undefined;
    isAsTyped?: boolean | undefined;
}): HTMLInputElement;
/** A box for several lines, with room for so many of them at first. */
export declare function createScoreTextArea(label: string, role: string, rows: number): HTMLTextAreaElement;
/**
 * Hear of the caret of a box being put somewhere, with a key that went down in
 * it or with the pointer: not of the focus that only comes by, with Tab, on its
 * way to what is next to the box.
 */
export declare function watchScoreCaret(box: HTMLTextAreaElement, onPut: () => void): void;
/** A list to choose one of: each option is `[value, words]`. */
export declare function createScoreSelect(label: string, options: readonly (readonly [value: string, text: string])[], data?: Record<string, string>): HTMLSelectElement;
/** Give a list other options, keeping what is chosen where it still is one. */
export declare function setScoreOptions(select: HTMLSelectElement, options: readonly (readonly [value: string, text: string])[]): void;
/** Whether the keyboard is the one of a Mac, with its own command key. */
export declare function isScoreMac(): boolean;
/** Whether it is fingers this is used with: on a phone, or on a tablet. */
export declare const isScoreTouch: () => boolean;
/**
 * Whether a key goes to another option of a closed list, or writes the
 * beginning of its name: each one on the way is chosen then, and none of them
 * need be the one that is wanted. On a Mac the arrows open the list instead.
 */
export declare const isScoreListWalk: ({ key, altKey, ctrlKey, metaKey, }: Pick<KeyboardEvent, "key" | "altKey" | "ctrlKey" | "metaKey">) => boolean;
/**
 * Have what a key went to seen whole, in what scrolls by itself: a browser is
 * content with a part of it. What was pressed stays where the finger is.
 */
export declare function revealScoreFocus(control: Element | null): void;
/**
 * Lets the parts of a bar change places, for the eye and for Tab alike: those
 * that `first` names, selector by selector, and then the others as they are
 * now. What has the focus is not moved, for it would lose it: the others go
 * round it.
 */
export declare function createScoreOrder(bar: HTMLElement): (first: readonly string[]) => void;
/**
 * Say on a row that scrolls sideways at which ends it goes on: `data-more` has
 * `start`, `end`, or both, for the style sheet to fade it there. The function
 * returned ends that.
 */
export declare function watchScoreEdges(row: HTMLElement): () => void;
/** Whether the window is as a media query says. */
export declare const isScoreMedia: (query: string) => boolean;
/** Hear when that changes, until the function returned is called. */
export declare function watchScoreMedia(query: string, onChange: () => void): () => void;
/**
 * A finger has no tooltip. A button with a picture, held for a moment, says
 * what it does, and does nothing when it is let go of.
 */
export declare function nameHeldScoreButtons(root: HTMLElement, say: (name: string) => void): void;
/** Whether something is there to be seen now, and of use. */
export declare const isScoreUsable: (element: HTMLElement) => boolean;
/** The first thing in a part of the popup that the Tab key stops at now. */
export declare const findScoreStop: (part: HTMLElement) => HTMLElement | null;
/** Whether what has the focus is a box or a list: it is left by itself. */
export declare function isScoreTextEntry(target: EventTarget | null): boolean;
/**
 * Whether a key is for what has the focus. A box to type in takes them all; a
 * list has no use for one with Ctrl held, and a check box only for a blank.
 */
export declare function isScoreEntryKey(target: EventTarget | null, { key, ctrlKey, metaKey }: KeyboardEvent): boolean;
export {};
