/** Draw every score under `root` once, for an export to be made of it. */
export declare function drawScores(root: ParentNode): Promise<void>;
export declare class ScoreStage {
    #private;
    readonly root: Element;
    constructor(root: Element);
    /**
     * Draw what is new or has changed. Until that is possible, a score keeps
     * the staves it had — or, the first time, its text.
     *
     * `isPrepared` says that the wait is over: a font that is not there by then
     * has failed, and will never be, so the score is drawn in its fallback.
     */
    update({ isDue, isPrepared, }?: {
        isDue?: boolean;
        isPrepared?: boolean;
    }): void;
    /** Take the staves out again, and show the text they stood in for. */
    destroy(): void;
}
