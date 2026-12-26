import type { ParsedElement, ParsedTune } from './score-parsed.js';
/**
 * The glissandos of a tune that `abcjs` has parsed. It draws one from the last
 * sign that began any, in whatever line or voice that was, draws only one of
 * two that meet at a note, and fails where a half stands by itself. Here they
 * are taken out of the notes, pair by pair, for the drawing to see to.
 */
export interface ParsedGlissandoEnd {
    line: ParsedTune['lines'][number];
    element: ParsedElement;
}
export interface ParsedGlissando {
    from: ParsedGlissandoEnd;
    to: ParsedGlissandoEnd;
}
/** Take every glissando out of the notes: those that lead from one to another. */
export declare function takeScoreGlissandos({ lines }: ParsedTune): ParsedGlissando[];
