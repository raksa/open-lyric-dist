import type { ScoreSign } from './score-edit-signs.js';
import { type ScoreEdit, type ScoreEditDone, type ScoreEditRefused } from './score-edit.js';
import { type ScoreSpan } from './score-spans.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Where a line that is there begins and ends: a slur, a hairpin, a glissando
 * and the bracket of an ending are made longer or shorter, and stay what they
 * are — a dotted slur dotted, a hairpin written its own way.
 */
/** Which end of such a line is moved, and whether to later (`1`) or earlier. */
export interface ScoreSpanStep {
    side: 'start' | 'end';
    direction: 1 | -1;
}
/** An edit of something on the score, and how that is known afterwards. */
export interface ScoreSignMoved extends ScoreEditDone {
    sign: ScoreSign;
}
/** Whether a sign has ends to be moved. A tie joins two notes, whatever is chosen. */
export declare const canMoveScoreSpanEnd: (sign: ScoreSign | null) => boolean;
/**
 * From where to where such a line goes: the events its halves are written at,
 * and those the bars of an ending begin and end with. `null` where it is not
 * there any more.
 */
export declare function findScoreSpanReach(walk: ScoreWalk, sign: ScoreSign | null): {
    from: number;
    to: number;
} | null;
/**
 * Whether two signs are one slur, hairpin, glissando or ending. Where a line of
 * music ends in it, it is drawn in pieces, and each of them knows the end that
 * is in its own line.
 */
export declare function isSameScoreSpan(walk: ScoreWalk, one: ScoreSign, other: ScoreSign): boolean;
/**
 * Have a slur go from one note to another — or two of them, of which one begins
 * there and one ends there: they are one slur then.
 */
export declare function stretchScoreSlurs(walk: ScoreWalk, slurs: readonly ScoreSpan[], first: ScoreEvent, last: ScoreEvent): ScoreEdit;
/**
 * Move one end of a slur, a hairpin or a glissando to the next note of its part
 * or to the one before, and one end of an ending by a bar. It is over two notes
 * at least, or one bar, crosses no other one, and is the same sign as before.
 */
export declare function moveScoreSpanEnd(walk: ScoreWalk, sign: ScoreSign, step: ScoreSpanStep): ScoreSignMoved | ScoreEditRefused;
