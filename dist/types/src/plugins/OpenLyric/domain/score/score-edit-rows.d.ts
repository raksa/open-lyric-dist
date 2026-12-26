import { type ScoreNoteInput } from './score-edit.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/** What a row of notes became. */
export interface ScoreRowDone {
    walk: ScoreWalk;
    /** The first of what each note is written as, by its place in the events. */
    written: number[];
    /**
     * What the next note goes over; `null` where the voice ends, and the line
     * behind a bar that lacks time.
     */
    next: number | null;
}
/**
 * Write the first of `notes` one after the other in `part`, from the event `at`
 * on: as many as go over nothing but plain notes and rests, each as
 * {@link writeScoreNotes} does it. `give` says what a note is written as at an
 * event. `null` where that is less than two of them.
 */
export declare function writeScoreRow<Note extends ScoreNoteInput>(walk: ScoreWalk, at: number, part: number, notes: readonly Note[], give: (over: ScoreEvent, note: Note) => ScoreNoteInput): ScoreRowDone | null;
