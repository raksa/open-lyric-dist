import type { ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
import type { ParsedTie } from '../OpenLyric/domain/score/score-ties.js';
/**
 * Have every tie drawn from its head to the head it is held on in, for a tune
 * that is to be drawn. `abcjs` ends one at whatever comes next, or leaves it
 * open: then it runs on over the bars behind it. One that leads nowhere is a
 * short curve here, and so is one that comes into a later ending.
 */
export declare function leadScoreTies({ lines }: ParsedTune, ties: readonly ParsedTie[]): void;
