import type { ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import type { ScoreTextPoint } from '../../OpenLyric/domain/score/score-edit-text-places.js';
import { type ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
import type { ScoreDrawnSign, ScoreSignKind } from '../drawn-signs.js';
/**
 * Which thing of the score each drawn sign is: the engraver says what it drew
 * and where in the tune that is written; here it becomes the word, the slur or
 * the line of a title that a press on it means.
 */
/** Something on the paper that is no note: words, a chord symbol, a slur … */
export interface ScorePaperSign {
    kind: ScoreSignKind;
    /** What it is on the score, to be read, written anew or taken away. */
    sign: ScoreSign;
    /**
     * The note, rest, bar line or change it is written at, or in front of;
     * `null` for what stands over the score, or under it.
     */
    event: number | null;
    /** What is drawn of it: for a text of several lines, its own line. */
    element: Element;
    /** Of a text by a note: its place, as one says it that has one of its own. */
    point?: ScoreTextPoint;
}
/** How a place of the tune, or of the drawing, leads back to the score. */
export interface ScorePaperPlaces {
    /** The line and column of the score a place of the tune comes from. */
    originOf(offset: number): {
        line: number;
        column: number;
    } | null;
    /** The event drawn from a place of the tune. */
    eventOf(offset: number): number | null;
    /** The event that is drawn next after an element. */
    nextOf(element: Element): number | null;
}
/**
 * Whether a sign stands by itself also for whoever writes notes: a word, a
 * title, a clef. Curves and signs at a note are in the way of the next one.
 */
export declare const isStandingScoreSign: ({ kind }: ScorePaperSign) => boolean;
/**
 * The lines of a text, one under the other: of words, the verses under a note.
 * One that says nothing keeps its place. The engraver ends the last of the
 * words with a line break, and draws a line more for it.
 */
export declare const listScoreTextLines: (text: Element) => Element[];
/** What every drawn sign is, line by line where it is a text of several. */
export declare function readScorePaperSigns(drawn: ReadonlyMap<Element, ScoreDrawnSign>, walk: ScoreWalk, { originOf, eventOf, nextOf }: ScorePaperPlaces): Map<Element, ScorePaperSign[]>;
