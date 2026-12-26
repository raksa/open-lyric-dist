import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * An edit of the staves with every note sounding as it did in front of it, by
 * the octaves that a change of clef has moved it. `gone` is a voice that the
 * edit takes out of the score. A note that would be too high or too low for any
 * keyboard stays as it is written.
 */
export declare function keepScoreOctaves(walk: ScoreWalk, edit: ScoreEdit, gone?: string | null): ScoreEdit;
