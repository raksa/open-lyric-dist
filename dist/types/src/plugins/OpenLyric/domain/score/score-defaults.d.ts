import type { ScoreDefaults } from './score-check.js';
/** A half-typed or wrong value counts as none, so the score still draws. */
export declare function readConfigScoreDefaults(configBody: string): ScoreDefaults;
/** {@link readConfigScoreDefaults} for a whole song document. */
export declare function readScoreDefaults(markdown: string): ScoreDefaults;
