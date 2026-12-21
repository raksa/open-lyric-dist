/**
 * Sheet music on paper. Print copies the markup on screen, and staves drawn
 * for a narrow panel would come out as large as the page is wider than it. So
 * the copy is laid out at the page's width first, and the plugin that draws
 * scores draws them there.
 *
 * A song without a score is handed back at once: a window may be opened and
 * filled only while the click that asked for it still counts.
 */
/** The preview's `finishExportSurface`. */
export type FinishSurface = (surface: HTMLElement) => void | Promise<void>;
/** A score with music in it: what there is to draw. */
export declare const DRAWABLE_SCORE_SELECTOR = ".ol-score[data-ol-score-tune]";
/**
 * `surface`, a detached copy of a preview, ready to print: at once without
 * sheet music, or once that is drawn.
 */
export declare function preparePrintSurface(surface: HTMLElement, finishSurface: FinishSurface | null | undefined): HTMLElement | Promise<HTMLElement>;
/** {@link preparePrintSurface} for the markup of `root`, a live preview. */
export declare function preparePrintMarkup(markup: string, root: HTMLElement | null, finishSurface: FinishSurface): string | Promise<string>;
