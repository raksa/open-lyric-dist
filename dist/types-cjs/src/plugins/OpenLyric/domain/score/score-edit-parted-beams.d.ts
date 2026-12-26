import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * An edit that takes bar lines out of the music, or dotted ones out of its
 * bars, with the notes under one beam again that were before such a line was put
 * between them. `former` are the lines the score had, step by step, up to those
 * the edit is made on.
 */
export declare function joinPartedScoreBeams<Edit extends ScoreEdit>(walk: ScoreWalk, edit: Edit, former: readonly (readonly string[])[]): Edit;
