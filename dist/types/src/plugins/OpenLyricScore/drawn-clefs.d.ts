import { type ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
/**
 * Have a change of clef drawn that stands in another part of a staff than the
 * first. The engraver leaves room for it and hides it, as it does with a bar
 * line, which all the parts have.
 */
export declare function showScorePartClefs({ lines }: ParsedTune): void;
