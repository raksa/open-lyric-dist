import { OLFenceDefinition } from './OLFenceDefinition.js';
/** What a section is called whose fence says nothing after `ol:`. */
declare const UNNAMED_SECTION = "Section";
/**
 * A section whose name the app does not know (`ol:Strophe`). It is not in the
 * registry: it only gets a card like any other, to be edited, named and
 * deleted from. What is in it can be words or rows of chords.
 */
declare class OLUnknown extends OLFenceDefinition {
    constructor(info?: string);
    getPreviewChordInsertStyle(): string;
    renderPreviewBody(context: any): any;
}
export { OLUnknown, UNNAMED_SECTION };
