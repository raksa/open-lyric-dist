import type { ScoreDefaults } from './score-check.js';
import type { ScoreLineOrigin } from './score-origin.js';
/**
 * Builds the tune an `ol:Score` body stands for: the body itself, plus what
 * the song's `Config` already says — key, time and tempo — and minus what
 * would trip the engraver.
 */
export interface ScoreDisplay {
    /** The song's `Config` values, for a score that names none of its own. */
    defaults?: ScoreDefaults;
    /** The key to show the song in, when it is not its own. */
    targetKey?: string;
    hideChords?: boolean;
    simplifyChords?: boolean;
}
export interface ComposedScore {
    /** The whole tune, for the engraver. */
    tune: string;
    /** One entry per line of {@link tune}. */
    origins: ScoreLineOrigin[];
    /** The notation itself, for a reader with nothing to draw it. */
    lines: {
        text: string;
        sourceLine: number;
    }[];
}
/** The tune of a score's body, or `null` while it holds no music. */
export declare function composeScore(bodyLines: readonly string[], { defaults, targetKey, hideChords, simplifyChords, }?: ScoreDisplay): ComposedScore | null;
