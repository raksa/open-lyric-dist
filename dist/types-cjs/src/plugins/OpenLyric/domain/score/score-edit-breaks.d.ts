import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Where a line of music ends inside a bar that `isBar` names, what ends that
 * bar comes up to it from the next line: a line of a score ends at a bar
 * line. The words under the notes go with them. Lines that cannot give their
 * notes away — both have the same words, for a `\` joins them — stay as they
 * are.
 */
export declare function settleScoreLineEnds(walk: ScoreWalk, isBar: (number: number) => boolean): string[];
/**
 * Begin a new line of music after the bar of `at` — in the score, a line of
 * music is a line of its text — or join the two lines that part there. The
 * words under them part, or join, with them. Lines that a `\` joins, or that a
 * `!` parts, are written the way they are drawn first. Where a line ends in the
 * middle of the bar already, that is the break that is taken away.
 */
export declare const toggleScoreLineBreak: (walk: ScoreWalk, at: number) => ScoreEdit;
/**
 * Begin a new line of music at the note or rest `at`, wherever it stands in its
 * bar, in every voice at the same time — or, where a line begins with it, join
 * that to the one before. So a hymn has a line of its words under each line of
 * its music, though the phrases begin on an upbeat. At the first note of a bar
 * this is what {@link toggleScoreLineBreak} does after the bar before.
 */
export declare function toggleScoreLineHere(walk: ScoreWalk, at: number): ScoreEdit;
/**
 * How many bars every line of music has, but for the last one; `null` where
 * they have not all as many, or there is one line only.
 */
export declare function readScoreBarsInLine(walk: ScoreWalk): number | null;
/**
 * Write the music in lines of `count` bars each, in every voice, with the words
 * under them. A line that cannot be broken there, or joined, stays as it is.
 * `selected` is what is to be selected still.
 */
export declare function setScoreBarsInLine(walk: ScoreWalk, count: number, selected?: readonly number[]): ScoreEdit;
/**
 * Bring the bars `from` to `to` up to the line of music in front of them, in
 * every voice in which a line begins with one of them: with their words, and
 * with the fields between. `null` where that cannot be.
 */
export declare function raiseScoreBars(walk: ScoreWalk, from: number, to: number): ScoreWalk | null;
/**
 * Have the lines of all voices begin at the same bars. A line that the voice
 * that goes on the longest does not begin there is joined to the one before
 * it, and one that only that voice begins is begun in the others. Where that
 * cannot be, or a title stands in front of the line, it is done the other way
 * round. `selected` is what is to be selected still.
 */
export declare function matchScoreLines(walk: ScoreWalk, selected?: readonly number[]): ScoreEdit;
