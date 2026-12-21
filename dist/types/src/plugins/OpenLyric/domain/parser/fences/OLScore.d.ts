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
    renderPreviewBody(context: any): any;
}
export { OLScore };
