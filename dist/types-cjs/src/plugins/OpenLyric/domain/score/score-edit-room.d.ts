import { type ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/** Move what stands at a place, and what follows it, further to the right. */
export declare function addScoreRoom(walk: ScoreWalk, at: number): ScoreEdit;
/** Take away the room {@link addScoreRoom} adds, one `y` at a time. */
export declare function removeScoreRoom(walk: ScoreWalk, at: number): ScoreEdit;
