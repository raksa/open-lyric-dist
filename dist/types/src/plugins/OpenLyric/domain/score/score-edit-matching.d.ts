import { type ScoreWalk } from './score-walk.js';
/**
 * The score with its voices standing together again, from the bar `from` up to
 * where the time changes next, or all of it. `null` where none lacks a thing.
 */
export declare function matchScoreVoices(walk: ScoreWalk, from?: number): ScoreWalk | null;
