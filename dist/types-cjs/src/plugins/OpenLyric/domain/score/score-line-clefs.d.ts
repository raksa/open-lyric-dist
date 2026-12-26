import { type ScoreLine } from './score-lexer.js';
/** The clef a staff is in, and one of the voices on it. */
export interface ScoreLineClef {
    voice: string;
    clef: string;
    /** Which of the `[V:2 …]` among the notes of its line has to say it, if one. */
    place?: number;
}
/**
 * What has to be said again of the clefs, by the line it goes with: a `V:`, or
 * a line of music, which it goes in front of. The engraver begins each line of
 * a voice in the clef its `V:` names, whatever that has changed to since; and
 * one whose `V:` names none in the last clef there was in any voice. Of several
 * voices on a staff, it takes the clef of the one that named one last, and not
 * that of the first, which the staff is in. A line that is `joined` to the one
 * before it is none of its own.
 */
export declare function listScoreLineClefs(lines: readonly ScoreLine[], joined: ReadonlySet<number>): Map<number, ScoreLineClef[]>;
