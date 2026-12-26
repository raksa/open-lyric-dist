import type { DrawnTune } from './drawn-tune.js';
/**
 * Draw a bar line dotted, from the one drawn through: a path around it, or a
 * line in Firefox, for which the engraver draws it as one.
 */
export declare function dotScoreBarLine(line: Element): void;
/** Draw the dotted bar lines of a tune that `abcjs` has drawn as such. */
export declare function dotDrawnBarLines({ lines }: DrawnTune): void;
