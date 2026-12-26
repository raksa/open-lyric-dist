import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Free the notes and rests `gone` of the lines over them. They are of one part
 * of a voice, one after the other. A slur, a hairpin or the like that is all
 * over them goes. One that only ends there ends at the last note in front of
 * them, and one that only begins there begins at the first behind; left with
 * one note it goes as well. One that goes over all of them, and on, stays. With
 * `keepsSigns` this is done to slurs and glissandi only: a hairpin says
 * something of the time, as a dynamic does. No event is another one by that.
 */
export declare function cutScoreSpansAt(walk: ScoreWalk, gone: readonly ScoreEvent[], { keepsSigns }?: {
    keepsSigns?: boolean | undefined;
}): ScoreWalk;
