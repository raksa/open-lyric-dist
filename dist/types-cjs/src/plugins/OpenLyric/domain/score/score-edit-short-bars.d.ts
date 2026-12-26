import { type ScoreProblem } from './score-check.js';
import { type OpenedScore } from './score-edit-opened.js';
import { type ScoreEdit, type ScorePlace, ScoreRewrite } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreBar, type ScoreWalk } from './score-walk.js';
/** The bar that a problem with its length is about. */
export declare function findScoreProblemBar(walk: ScoreWalk, { lineIndex, start }: ScoreProblem): ScoreBar | null;
/**
 * The lengths a bar that is too short may be filled up to: the one it is to
 * have, and `beside`, how long it is in another voice, if that is longer.
 */
export declare const listFullScoreBarLengths: (walk: ScoreWalk, bar: ScoreBar, beside: Fraction) => Fraction[];
/**
 * The bars that the checker calls too short, and that can be filled up. A bar
 * line ends each of them.
 */
export declare function listShortScoreBars(walk: ScoreWalk): readonly ScoreBar[];
/** Such a bar, by the line that ends it; `null` for any other event. */
export declare const findShortScoreBar: (walk: ScoreWalk, line: number | null) => ScoreBar | null;
/**
 * Fill a bar up that is too short until it is `length` long, with
 * {@link listFullScoreBarLengths}: with rests, but a note that is tied on into
 * the next bar lasts until then.
 */
export declare function fillUpShortScoreBar(rewrite: ScoreRewrite, walk: ScoreWalk, bar: ScoreBar, length: Fraction, { isMerging }?: {
    isMerging?: boolean | undefined;
}): void;
/**
 * The bar of a voice that is too short and that ends at such a time, in whole
 * notes from the start of the voice: what comes next goes into it still.
 */
export declare const findShortScoreBarUntil: (walk: ScoreWalk, voice: string, end: Fraction) => ScoreBar | null;
/** The line that ends a bar of a voice, in the score as an edit left it. */
export declare function findScoreBarClose(lines: readonly string[], { defaults }: ScoreWalk, voice: string, number: number): ScorePlace | null;
/**
 * The score with every bar of a voice filled up that is too short, and that
 * something runs out of which lasts from one time to another, in whole notes
 * from the start of the voice; `null` where it runs out of none.
 */
export declare function openShortScoreBars(walk: ScoreWalk, voice: string, from: Fraction, to: Fraction): OpenedScore | null;
/**
 * The score with the time written out that a bar lacks, in front of the line
 * that ends it, and what stands there in `part` first — or in the first part,
 * where the bar has no such part. `null` for a line that ends no bar that is
 * too short.
 */
export declare function openShortScoreBarEnd(walk: ScoreWalk, line: number, part?: number): {
    walk: ScoreWalk;
    at: number;
} | null;
/** Fill a bar up that is too short; the first thing that fills it is selected. */
export declare function fillShortScoreBar(walk: ScoreWalk, bar: ScoreBar): ScoreEdit;
