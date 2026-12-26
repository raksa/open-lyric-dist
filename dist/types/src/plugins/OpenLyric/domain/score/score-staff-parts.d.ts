import type { ScorePitch } from './score-pitch.js';
import { type Fraction } from './score-time.js';
import type { ScoreVoice, ScoreWalk } from './score-walk.js';
/**
 * What stands on one staff: the parts of a voice (`A & B`), and those of the
 * voices that share the staff with it. To the engraver each of them has
 * accidentals of its own. Whoever reads the staff has them all on the same
 * lines: after the first F of `^F4 G4 & z4 F4` the other one looks sharp as
 * well, unless a natural sign tells it from that.
 */
/** One part of a voice on a staff. */
export interface ScoreStaffPart {
    voice: ScoreVoice;
    part: number;
}
/** Notes of a staff that are struck together. */
export interface ScoreStaffNotes {
    /** Which of the parts of the staff they are in. */
    row: number;
    /** Where they begin: the bar, and how far into it. */
    bar: number;
    time: Fraction;
    pitches: readonly ScorePitch[];
    /** Which of them have an accidental in front of them. */
    marked: readonly boolean[];
}
/** The parts of a score, those of one staff together. */
export declare function listScoreStaffParts({ lines, voices, }: Pick<ScoreWalk, 'lines' | 'voices'>): ScoreStaffPart[][];
/** What is written in one bar of a staff. */
export declare function readScoreStaffBar({ events }: Pick<ScoreWalk, 'events'>, parts: readonly ScoreStaffPart[], bar: number): ScoreStaffNotes[];
/**
 * Whether it takes an accidental to tell a note from another on its line: from
 * one of its own chord, or from what another part of the staff has there, at
 * the same time or last before it in the bar. Of the `bar`, it is enough to
 * have what is on that line.
 */
export declare function isScoreNoteAmbiguous({ row, time, pitches }: Pick<ScoreStaffNotes, 'row' | 'time' | 'pitches'>, { step, alteration }: ScorePitch, bar: readonly ScoreStaffNotes[]): boolean;
