import { type ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
/**
 * Have ties and slurs go to the side that the stems say, wherever no other part
 * of a bar shows. The engraver draws all of a line over the notes as soon as
 * one bar has a second part, be it nothing but the hidden rest that carries a
 * chord symbol.
 */
export declare function bendScoreCurves({ lines }: ParsedTune): void;
