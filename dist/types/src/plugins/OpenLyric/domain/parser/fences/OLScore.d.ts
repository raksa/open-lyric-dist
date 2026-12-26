import { OLFenceDefinition } from './OLFenceDefinition.js';
/**
 * Sheet music, written in ABC notation.
 *
 * It belongs to the whole song rather than to a step of it, so it has no
 * `Structure` code; the Config's `Score Notation` names the ones the song
 * shows. Several scores are several arrangements (`Score 1` piano, `Score 2`
 * melody) — the hands of one piano part are voices inside one fence.
 */
declare class OLScore extends OLFenceDefinition {
    constructor();
    getSnippetBodyLines(): string[];
    validateBody(context: any): void;
    getPreviewChordInsertStyle(): string;
    /**
     * The way into the score editor, left of the pencil: the same notes edited
     * as music instead of as text.
     *
     * It carries the body's line range as the pencil does, and the part name,
     * by which the write-back finds the fence again if lines moved while the
     * editor was open. The core only renders it; the editor belongs to the score
     * plugin, and the button shows on a page that has one to open
     * (`data-ol-score-editing`, see `preview/controller/score-editing.ts`).
     */
    renderPreviewExtraActions(context: any): string;
    renderPreviewBody(context: any): any;
}
export { OLScore };
