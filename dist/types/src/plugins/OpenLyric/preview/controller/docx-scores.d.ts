/**
 * Sheet music in the Word document: one picture per system, so that Word can
 * break a page between two of them.
 *
 * The staves are drawn anew, at the width of the document's text column and
 * with words the size of its text — by the preview's own plugin, through
 * `finishSurface`. Without one, a score stays its notation.
 */
import { type FinishSurface } from '../../../../editor/components/internal/page-scores.js';
/** A picture of a system, for `export-docx.ts` to put in the document. */
declare const DOCX_SCORE_PICTURE_CLASS = "ol-score__picture";
/** On the picture of a system that the score has begin a new page. */
declare const DOCX_SCORE_PAGE_CLASS = "ol-score__picture--page";
/**
 * Put pictures in the place of the scores under `root`, a detached copy of the
 * Markdown preview. One that cannot be drawn is left as it is.
 */
declare function pictureDocxScores(root: HTMLElement, { finishSurface, fontFamily, }: {
    finishSurface?: FinishSurface;
    fontFamily?: string;
}): Promise<void>;
export { DOCX_SCORE_PAGE_CLASS, DOCX_SCORE_PICTURE_CLASS, pictureDocxScores };
