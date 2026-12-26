import { type ScoreEdit } from './score-edit.js';
import { type ScoreLine } from './score-lexer.js';
import type { ScoreWalk } from './score-walk.js';
import { type ScoreStaff, type ScoreStaffTie } from './score-staves.js';
interface ScoreVoicePlace {
    id: string;
    /** `V:2 merge`: on the staff of the voice declared before it. */
    isMerged: boolean;
    /** Where its staff on the paper begins, be it an empty one; `null` for none. */
    drawnAt: {
        line: number;
        column: number;
    } | null;
}
/** The voices of a score, in the order the engraver meets them. */
export declare function readScoreVoicePlaces(lines: readonly ScoreLine[]): ScoreVoicePlace[];
/** How the voices of a score stand on its staves, top to bottom. */
export declare function readScoreStaves({ lines, }: {
    lines: readonly ScoreLine[];
}): ScoreStaff[];
/**
 * The voices on the staff of a voice, itself among them: one key and one time
 * is drawn for all of them.
 */
export declare function listScoreStaffVoices(walk: ScoreWalk, voice: string): string[];
/**
 * The voice whose clef the staff of a voice is in, itself for one that has a
 * staff alone: of several, the first one on the staff that can be seen.
 */
export declare function findScoreStaffHead({ lines }: {
    lines: readonly ScoreLine[];
}, voice: string): string;
/**
 * Where the top staff on the paper begins in the lines of a score, which may
 * be after the others.
 */
export declare function findScoreTopStaff({ lines }: ScoreWalk): {
    line: number;
    column: number;
};
/**
 * Names for the voices the line cannot call by their own, as it takes letters
 * and digits only: `RH-1` is `RH1` then. So is the music in front of every
 * `V:`, which has no name (`''`), given one: the first number that is free.
 */
export declare function nameScoreVoices(ids: readonly string[]): Map<string, string>;
/** Whether the staff of a voice is held to the one above it that way. */
export declare function isScoreStaffTied(walk: ScoreWalk, voice: string, tie: ScoreStaffTie): boolean;
/** Hold the staff of a voice to the one above it, or part the two. */
export declare function toggleScoreStaffTie(walk: ScoreWalk, voice: string, tie: ScoreStaffTie): ScoreEdit;
/** Whether all the staves of a score are held together that way. */
export declare function areAllScoreStavesTied(walk: ScoreWalk, tie: ScoreStaffTie): boolean;
/** Hold all the staves of a score together, or let each stand by itself. */
export declare function toggleAllScoreStaffTies(walk: ScoreWalk, tie: ScoreStaffTie): ScoreEdit;
/** Whether a voice shares its staff with another one. */
export declare function isScoreStaffShared(walk: ScoreWalk, voice: string): boolean;
/**
 * Put a voice on the staff above its own, to share it with the voices written
 * there; a voice that shares a staff gets one of its own again. The staff is
 * in the clef of its first voice.
 */
export declare function toggleScoreSharedStaff(walk: ScoreWalk, voice: string): ScoreEdit;
/**
 * Move a voice up (-1) or down (1): past the voice it shares its staff with,
 * else its whole staff, and at the edge of a group the whole group.
 */
export declare function moveScoreVoice(walk: ScoreWalk, voice: string, step: -1 | 1): ScoreEdit;
/** Whether the voices of two scores stand on their staves in the same way. */
export declare const areScoreStavesAlike: (one: {
    lines: readonly ScoreLine[];
}, other: {
    lines: readonly ScoreLine[];
}) => boolean;
/**
 * Have the voices of a score stand as they did in its lines at another time.
 * They are the same voices in the same order, though one may have been given a
 * name since.
 */
export declare function returnScoreStaves(walk: ScoreWalk, former: readonly ScoreLine[]): ScoreEdit;
/** Give a voice that is about to be written its place in the `%%score` line. */
export declare function addToScoreStaves(lines: readonly string[], voice: string): string[];
/** Take a voice whose music is gone out of the `%%score` line. */
export declare function removeFromScoreStaves(lines: readonly string[], voice: string): string[];
/**
 * The one line the engraver is to set the staves out by, to be put in front of
 * every voice whatever line it is written on. A voice that is never drawn is
 * left out: a group that begins with one would be drawn into the group before
 * it.
 */
export declare function composeScoreStaves(lines: readonly ScoreLine[]): {
    line: number;
    text: string;
} | null;
export {};
