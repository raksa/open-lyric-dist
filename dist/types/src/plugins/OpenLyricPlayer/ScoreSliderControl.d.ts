/**
 * A number of the player's on the bar of a score, the speed or the volume: a
 * button, and a small popup with a slider over the page. The popup is the
 * browser's own (`popover`), so no panel that scrolls cuts it off, and Escape
 * or a click elsewhere closes it.
 */
export interface ScoreSliderControlOptions {
    /** What it is of; its classes end in this. */
    kind: 'speed' | 'volume';
    /** What it is called. */
    label: string;
    /** Where the slider goes from and to; `1` is 100%. */
    least: number;
    most: number;
    /** An icon for the button, in place of the number. */
    icon?: string;
    /** Give the popup a button back to 100%. */
    hasReset?: boolean;
    /**
     * How long the thumb rests before the number is picked; the number that
     * shows goes with the thumb. Default `0`, at once.
     */
    restMs?: number;
    /** Told of the number that is picked. */
    onPick: (value: number) => void;
}
export declare class ScoreSliderControl {
    #private;
    /** The button, with the popup behind it. */
    readonly element: HTMLElement;
    constructor({ kind, label, least, most, icon, hasReset, restMs, onPick, }: ScoreSliderControlOptions);
    /** Show the number there is, also one between two steps of the slider. */
    show(value: number): void;
    /** Close it, and forget what has not been picked yet. */
    detach(): void;
}
