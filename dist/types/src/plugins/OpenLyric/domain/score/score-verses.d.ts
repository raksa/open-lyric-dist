import type { ScoreDefaults } from './score-check.js';
import { type ScoreLine } from './score-lexer.js';
import { type ScoreLyricLine, type ScoreWalk } from './score-walk.js';
/**
 * Where the words under the music are written. Between two lines of music that
 * a `\` joins, a `w:` line says the words of the first of them — but the
 * engraver, which takes the next line of the text for more of the music, draws
 * the letters of the words as notes. The words belong behind the whole line.
 *
 * A `\` at the end of a `w:` line joins the next one to it: the two are one
 * verse. Whatever else comes next the engraver would take for words as well.
 */
/** The lines of a score in another order, and where each stood before. */
export interface MovedScoreLines {
    lines: string[];
    sources: number[];
}
/**
 * Write each verse that goes on over several `w:` lines on one. `null` where
 * there is none, or none that is meant.
 */
export declare function joinScoreVerseLines(walk: ScoreWalk, isMeant?: (lyric: ScoreLyricLine) => boolean): MovedScoreLines | null;
/**
 * Whether the music a verse stands under goes on, by a `\`, in lines that have
 * words too. Without a `w:` line in between those would begin under the first
 * of them: where the words above them go, a `w: *` has to stay.
 */
export declare function isScoreVerseBetween({ events, lines, lyrics }: ScoreWalk, { line, row, voice }: ScoreLyricLine): boolean;
/** The `w:` lines that are laid under the same notes, the first verse first. */
export declare function listScoreVerses({ lyrics }: ScoreWalk): ScoreLyricLine[][];
/**
 * Write the words between lines of music that a `\` joins behind the last of
 * those lines, one line for each verse. `null` where there are none, or none
 * among the lines of music that are meant.
 */
export declare function gatherScoreWords(walk: ScoreWalk, isMeant?: (line: number) => boolean, textOf?: (lyric: ScoreLyricLine) => string): MovedScoreLines | null;
/**
 * The lines of a score with their words where the engraver draws them right,
 * and without a `\` that joins nothing: whatever came next would be read as
 * music, or as words. `null` where the score can stay as it is.
 */
export declare function placeScoreWords(written: readonly ScoreLine[], defaults: ScoreDefaults): MovedScoreLines | null;
