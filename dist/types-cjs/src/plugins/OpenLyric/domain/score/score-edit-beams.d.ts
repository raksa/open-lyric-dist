import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/** Whether the chosen notes are under one beam: one alone, with a note beside it. */
export declare function areScoreNotesBeamed(walk: ScoreWalk, targets: readonly number[]): boolean;
/**
 * Put the chosen notes under one beam, over the short rests between them; asked
 * of notes that are under one already, break it between them. One note alone is
 * joined to the note after it, or parted from it — or, at the end of its beam,
 * from the one before.
 */
export declare function toggleScoreBeam(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/** How many beams go on over a break of the ones inside them. */
export type ScoreOuterBeams = 1 | 2;
/** Whether the inner beams break there, with so many that go on. */
export declare function areScoreInnerBeamsBroken(walk: ScoreWalk, targets: readonly number[], outer: ScoreOuterBeams): boolean;
/**
 * Break the inner beams of short notes, with one beam or two that go on over
 * the break: in front of the chosen note, or on both sides of several, which
 * makes them a group under the beam. Asked again, the beams go through.
 */
export declare function toggleScoreInnerBeams(walk: ScoreWalk, targets: readonly number[], outer: ScoreOuterBeams): ScoreEdit;
/**
 * Beam the short notes by the beat: those of one beat go under one beam, and
 * a beam ends where the next beat begins and at a rest. In the bars of the
 * chosen events, or in every bar where none is chosen. Bars the editor cannot
 * time are left as they are.
 */
export declare function beamScoreByBeat(walk: ScoreWalk, targets?: readonly number[]): ScoreEdit;
