import { type ScoreEdit, type ScoreNoteInput } from './score-edit.js';
import { type ScoreDressKind } from './score-edit-dress.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * How long a note or a rest at `at` gets that is to last `duration`: it ends
 * with the ending it stands in. What is written behind that is played another
 * time, and has notes of its own.
 */
export declare function fitScoreLength(walk: ScoreWalk, at: number, duration: Fraction): Fraction;
/**
 * {@link writeScoreNotes}, over rests of several bars and dotted pairs too, and
 * into the time a bar lacks: a note goes on into the next bar only when that is
 * full. The cursor stays in it where it is not full yet.
 * What belongs to the notes it goes over goes with them: their heads, the
 * signs that say how they are played, their grace notes. What belongs to the
 * place stays — words, chord symbols and texts, dynamics, jumps, slurs — but
 * for the kinds that `strips` names.
 */
export declare const enterScoreNotes: (walk: ScoreWalk, at: number, input: ScoreNoteInput, strips?: ReadonlySet<ScoreDressKind>) => ScoreEdit;
/**
 * {@link resizeScoreEvent}, over rests of several bars and dotted pairs too, and
 * into the time a bar lacks.
 */
export declare const resizeScoreNotes: (walk: ScoreWalk, at: number, duration: Fraction) => ScoreEdit;
