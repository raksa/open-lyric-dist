import { type ScoreRewrite } from './score-edit.js';
import { type Fraction } from './score-time.js';
import type { ScoreBar, ScoreEvent, ScoreWalk } from './score-walk.js';
/**
 * The rests a bar ends with where its music does not fill it: written behind
 * what is there, or anew together with the rests that are.
 */
/** Write rests anew in as many signs as `lengths` has. */
export declare const rewriteScoreRests: (rewrite: ScoreRewrite, rests: readonly ScoreEvent[], lengths: readonly Fraction[]) => void;
/**
 * Write rests behind the music of a bar until it is `length` long, in each of
 * its parts. With `isMerging`, the rests it ends with already are written anew
 * with them, where they are fewer then.
 */
export declare function fillUpScoreBar(rewrite: ScoreRewrite, walk: ScoreWalk, { parts, meter }: ScoreBar, length: Fraction, { isMerging }?: {
    isMerging?: boolean | undefined;
}): void;
