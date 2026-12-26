import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
type Place = Pick<ScoreEvent, 'bar' | 'time'>;
/** A place where one voice begins a line and another does not. */
export interface UnevenScoreLine extends Place {
    /**
     * The note or rest there of the voice that does otherwise than the leading
     * one: the line begins with it, or it sounds where one is missing.
     */
    event: ScoreEvent;
}
/** Where the lines of the voices do not match, from the first such place on. */
export declare function listUnevenScoreLines(walk: ScoreWalk): UnevenScoreLine[];
/** The lines of a score as the engraver is to get them, and where each came from. */
export interface EngraverLines {
    lines: string[];
    /** Which line each was, or was a part of; -1 for one that is new. */
    sources: number[];
    /** By line: pairs of a column there and the column of the score it stands for. */
    shifts: Map<number, [column: number, sourceColumn: number][]>;
}
/**
 * The lines of several voices the way the engraver takes them: those of all
 * begin at the same bars, and each voice has a name. `null` where the score can
 * stay as it is. A `!` that parts a line becomes the end of one, too: to the
 * engraver, words go under what stands behind it only, and where another `!`
 * follows, it is none.
 */
export declare function setLinesForEngraver(walk: ScoreWalk): EngraverLines | null;
export {};
