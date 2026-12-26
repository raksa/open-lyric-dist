import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * The beams of copied notes. Which note is joined to the next is written as a
 * blank between them, or none, and is part of what was copied: at the same
 * place in the beat the copy is beamed as the notes are. Anywhere else it is
 * beamed by the time, like all that is written.
 */
/** Where something stands in a beat: how far into it, and how long that is. */
type BeatPlace = readonly [into: Fraction, beat: Fraction];
/** How a note or a rest that was copied goes on to the one after it. */
export interface ScoreClipBeam {
    /** Whether they stand together, for one beam to go over both. */
    isJoined: boolean;
    places: readonly [left: BeatPlace, right: BeatPlace];
}
/**
 * Read how one of two notes and rests goes on to the other. `null` where no
 * beam could: over a bar line, from a longer note, among rests alone.
 */
export declare function readScoreClipBeam(walk: ScoreWalk, left: ScoreEvent, right: ScoreEvent): ScoreClipBeam | null;
/** Two events that were written one after the other, and how they were copied. */
export interface ScoreClipLink {
    left: ScoreEvent;
    right: ScoreEvent;
    beam: ScoreClipBeam;
}
/** Beam copied notes as they were, where they are at the same place in the beat. */
export declare function beamScoreClip(walk: ScoreWalk, links: readonly ScoreClipLink[]): ScoreWalk;
export {};
