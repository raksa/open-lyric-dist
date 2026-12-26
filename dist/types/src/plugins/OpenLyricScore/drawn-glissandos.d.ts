import type { ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
/**
 * Have every glissando drawn from its first note to its last: two that meet at
 * a note, and one that goes over the end of a line in two pieces.
 */
export declare function leadScoreGlissandos(tune: ParsedTune): void;
