import type { ScoreGlyphSpec } from './score-editor-items.js';
/** A box in the units of the engraver's drawing. */
export interface ScoreGlyphBox {
    left: number;
    top: number;
    right: number;
    bottom: number;
}
export declare const SCORE_GLYPH_CLASS = "ol-score-editor__glyph";
export declare const SCORE_GLYPH_TEXT_CLASS = "ol-score-editor__glyph-text";
/**
 * The box a path is drawn in, read from how it is written: every point it
 * names, the ones a curve only bends towards included — so the box is the
 * path's or a little more, and needs no layout to be known.
 */
export declare function readPathBox(path: string): ScoreGlyphBox | null;
/** Load the engraver the pictures are drawn with. */
export declare function prepareScoreGlyphs(): Promise<void>;
/**
 * The picture of a sign: a new element each time, for whoever places it.
 * `null` until {@link prepareScoreGlyphs} is done, and for a sign the
 * engraver drew nothing of.
 */
export declare function drawScoreGlyph(spec: ScoreGlyphSpec): SVGSVGElement | null;
/**
 * Show a sign in a button, or anywhere: its picture, or `text` where there
 * is none. The text is what musicians write, so it is no one's to translate.
 */
export declare function showScoreGlyph(target: Element, spec: ScoreGlyphSpec | undefined, text: string): void;
