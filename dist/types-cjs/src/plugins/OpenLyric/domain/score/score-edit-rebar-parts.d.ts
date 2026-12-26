import type { ScoreBarPlace } from './score-edit-held.js';
import { type ScoreEditRefused } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Set the bar lines of `count` bars from `start` on to `places`, counted from
 * where the first of them begins. A part that is not there in a bar counts as
 * silence, and one that has nothing in a new bar is left out there. `gone` is
 * where the lines stood that went; `null` where no line moves.
 */
export declare function moveScorePartLines(walk: ScoreWalk, start: number, count: number, places: readonly Fraction[]): {
    lines: string[];
    gone: ScoreBarPlace[];
} | ScoreEditRefused | null;
