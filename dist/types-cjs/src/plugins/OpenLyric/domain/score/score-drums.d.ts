import type { ScoreWalk } from './score-walk.js';
/**
 * The events that stand on a percussion staff, by their index. What is written
 * there are drums: no key moves them, and no signature makes others of them.
 * The clef that says so is named by the voice, or by a key: at the top for all
 * voices that name none, and in the music from there on.
 */
export declare function findScoreDrums(walk: ScoreWalk): Set<number>;
