import type { ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
/**
 * Give the hidden rests something to hold on to, for a tune that is to be drawn.
 * To the engraver one has neither head nor height: a tuplet that begins or ends
 * with one could not be drawn, and a fermata over one would make the score
 * vanish. So a rest that is seen stands in for it while the line is set. Then
 * its ink goes, the bracket of a tuplet in which nothing else is written, and
 * the slur that grace notes would have to it.
 *
 * Whatever asks which rests are hidden has to come first.
 */
export declare function holdScoreHiddenRests({ lines }: ParsedTune): void;
