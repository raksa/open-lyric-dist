import { type ScoreTextPlace } from './score-edit-marks.js';
import { type ScoreSign } from './score-edit-signs.js';
import type { ScoreSignMoved } from './score-edit-span-ends.js';
import { type ScoreEditRefused } from './score-edit.js';
import type { ScoreWalk } from './score-walk.js';
/**
 * Where a text by a note stands: in the row of those over the notes, under
 * them or beside them, `"^text"`, or at a place of its own, `"@10,30 text"`.
 */
/** A place in points from the note: so far to the right, and so far up. */
export interface ScoreTextPoint {
    x: number;
    y: number;
}
/** A text by a note: one of its lines, as it is selected. */
export type ScoreTextSign = Extract<ScoreSign, {
    type: 'text';
}>;
/** Whether something is a text by a note, which can be moved. */
export declare const canMoveScoreText: (sign: ScoreSign | null | undefined) => sign is ScoreTextSign;
/** Whether it is a chord symbol or a word, which stay in the row they are in. */
export declare const isScoreSignInRow: (sign: ScoreSign | null | undefined) => boolean;
/** All the lines of the text that a sign is one line of, from the first. */
export declare function listScoreTextRows(walk: ScoreWalk, sign: ScoreTextSign): ScoreTextSign[];
/** The place a text has of its own; `null` for one that is in a row. */
export declare function readScoreTextPoint(walk: ScoreWalk, sign: ScoreTextSign): ScoreTextPoint | null;
/** Give a text by a note a place of its own, in whole points. */
export declare const placeScoreText: (walk: ScoreWalk, sign: ScoreTextSign, { x, y }: ScoreTextPoint) => ScoreSignMoved | ScoreEditRefused;
/** Put a text by a note into the row of those over the notes, or under them … */
export declare const setScoreTextSide: (walk: ScoreWalk, sign: ScoreTextSign, side: ScoreTextPlace) => ScoreSignMoved | ScoreEditRefused;
