import { type ScoreLineBreak } from '../OpenLyric/domain/score/score-line-breaks.js';
import type { DrawnGroup, DrawnTune, DrawnVoice } from './drawn-tune.js';
/**
 * How far from the left edge of its staves all in a line of music would stand,
 * were it set as close as it can be. The engraver does so with the line that is
 * the widest of a page; any other it stretches to that, and says nowhere how
 * much of its width is needed. `gap` is what it keeps free in front of a note.
 */
export declare function packDrawnLine(voices: readonly DrawnVoice[], gap: number): Map<DrawnGroup, number>;
/**
 * Where to break the lines of a tune that has been drawn for a page `width`
 * wide, and is too wide for it. `places` is where each line of music can be.
 */
export declare function chooseDrawnBreaks({ lines }: DrawnTune, places: readonly (readonly ScoreLineBreak[])[], { width, gap }: {
    width: number;
    gap: number;
}): number[][];
