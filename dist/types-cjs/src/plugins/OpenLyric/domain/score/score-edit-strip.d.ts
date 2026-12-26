import { type ScoreEdit } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/**
 * Take away every slur that begins and ends at the chosen notes. One that only
 * reaches in stays: it is over other notes, too.
 */
export declare function removeScoreSlurs(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * Take away every sign the chosen notes have: dynamics, articulations,
 * ornaments, fingers, bowings, and the hairpins, trill lines and glissandi that
 * begin and end there. The shape and the colour of the heads, the jumps, the
 * slurs and all that is text stay.
 */
export declare function removeScoreSigns(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
