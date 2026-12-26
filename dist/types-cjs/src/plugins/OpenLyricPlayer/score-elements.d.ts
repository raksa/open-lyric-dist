import type { ScoreSection } from './score-timeline.js';
/**
 * Which element of a song each part of its sheet music is, and when it comes:
 * the sections of a score, by their names, laid along the song's `Structure`.
 *
 * With `isByLine`, a part is cued line by line. Nothing in the notation says
 * where a line of the lyrics begins, so the words under the notes are matched
 * to the words of the part. Where they are not the same words, only the first
 * line is cued: a slide that comes at a wrong place is worse than none.
 */
/** A step of the song's `Structure`: `Cx2` is one, played twice. */
export interface ScoreElementStep {
    partName: string;
    repeatCount: number;
    /** The words of the part, line by line; only read for cues by line. */
    lines?: readonly string[];
}
/** An element of the song, one of the times the music comes to it. */
export interface ScoreElement {
    /** The place of its step in the song's `Structure`, from 0. */
    index: number;
    partName: string;
    /** Which play of a repeated step it is, from 0: of `Cx2`, 0 or 1. */
    repeatIndex: number;
    repeatCount: number;
    /** The line of the part, for cues by line; `null` for the part as a whole. */
    line: {
        index: number;
        count: number;
    } | null;
}
export interface ScoreElementCue extends ScoreElement {
    /** The same for one cue however often the cues are made anew. */
    key: string;
    /** In seconds at the tune's own tempo. */
    time: number;
}
/**
 * When the music comes to each element of the song. An element lasts until the
 * next one: a part of the music that the song does not have is none.
 */
export declare function createScoreElementCues(sections: readonly ScoreSection[], steps: readonly ScoreElementStep[], { isByLine }?: {
    isByLine?: boolean | undefined;
}): ScoreElementCue[];
