import { type ScoreClipTuplet } from './score-edit-clipboard.js';
import { type ScoreEdit } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/** The sizes of tuplet {@link makeScoreTuplet} writes. */
export declare const SCORE_TUPLET_SIZES: readonly number[];
/**
 * A tuplet to make: `count` notes in the time of `time` of them — of as many
 * as is usual, where that is not said. A number is a tuplet of so many.
 */
export type ScoreTupletKind = number | {
    count: number;
    time?: number;
};
/**
 * In the time of how many notes a tuplet of `count` is, where nobody says: as
 * is usual, there where a beat has three parts too (`isCompound`) — or, where
 * it divides a note that lasts `length`, as that can be divided. `null` for a
 * size without a usual time.
 */
export declare function findScoreTupletTime(count: number, { length, isCompound }?: {
    length?: Fraction;
    isCompound?: boolean;
}): number | null;
/**
 * A tuplet of rests that lasts `time`, to be written over; `null` where no
 * notes of one length make it up.
 */
export declare function createScoreTuplet(kind: ScoreTupletKind, time: Fraction, isHidden?: boolean): ScoreClipTuplet | null;
/**
 * Make a tuplet of the chosen notes: of several that add up to one, that one;
 * else each of them is divided, the note itself and rests.
 */
export declare function makeScoreTuplet(walk: ScoreWalk, targets: readonly number[], kind: ScoreTupletKind): ScoreEdit;
/**
 * Give a note or a rest of a tuplet another length, as it is written there.
 * The tuplet keeps its time: a longer note takes that of the notes behind it,
 * a shorter one leaves rests. The chord symbols and the texts over those
 * notes, and a change of clef or key among them, stay where they stand: the
 * note is written in two there, tied.
 */
export declare function resizeScoreTupletNote(walk: ScoreWalk, at: number, length: Fraction): ScoreEdit;
/**
 * Turn a tuplet back into one note, as long as the tuplet was: its first. The
 * chord symbols and texts over the others stay, and the note is tied to them.
 */
export declare function removeScoreTuplet(walk: ScoreWalk, at: number): ScoreEdit;
/** The same for every tuplet that some of the chosen notes are in. */
export declare function removeScoreTuplets(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
