import { type ScoreEdit, type ScoreNewGrace, type ScoreNoteTarget } from './score-edit.js';
import { type ScorePitch } from './score-pitch.js';
import { type Fraction } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/** Several with no length of their own are drawn as sixteenth notes. */
export declare const SCORE_GRACE_VALUE: Fraction;
/** Whether grace notes can be of this note value. */
export declare const isScoreGraceValue: (value: Fraction) => boolean;
/** What stands behind a grace note of this value: `/2` for a 32nd. */
export declare const formatScoreGraceLength: (value: Fraction) => string;
/**
 * The note value a grace note is drawn as: by the beams it shares with the
 * others. One alone has the flag of an eighth note, however long it is.
 */
export declare function readScoreGraceValue(walk: ScoreWalk, at: number, grace: number): Fraction | null;
/** One grace note, to be written again somewhere else. */
export declare function copyScoreGraceNote(walk: ScoreWalk, at: number, grace: number): ScoreNewGrace | null;
/**
 * Write a grace note in front of the note at `at`, or of the bar line behind a
 * note: after the grace notes there are, or in front of the one numbered
 * `before`. An accidental it needs is written, and the notes after it in the
 * bar keep their sound.
 */
export declare function addScoreGraceNote(walk: ScoreWalk, at: number, { length, ...pitch }: Partial<ScoreNewGrace> & ScorePitch, before?: number | null): ScoreEdit;
/**
 * The event that the grace notes after a note are written in front of: the next
 * one of its part, or the bar line behind it. `null` where the score ends
 * without one, or a second part of the bar begins.
 */
export declare function findScoreGracePlace(walk: ScoreWalk, at: number): number | null;
/**
 * What one goes through in a voice, note by note: its notes and rests as `part`
 * has them, the first part where a bar has no such one, and the bar lines with
 * grace notes in front of them.
 */
export declare function listScoreStops(walk: ScoreWalk, voice: string, part: number): number[];
/**
 * Write grace notes after the note at `at`, or after the last one in front of a
 * bar line: the note below it and itself once more, `B4 {AB}|`, the turn that a
 * trill ends with. Of notes struck together it is that of the highest, or of
 * the one numbered `note`. They stand in front of what comes next, and where
 * grace notes stand there already, those stay as they are. A rest they stand in
 * front of is where the next note is written.
 */
export declare function addScoreGracesAfter(walk: ScoreWalk, at: number, note?: number | null): ScoreEdit;
/**
 * Several notes as the edits of pitch take them, with the grace notes that go
 * along: those in front of them, and those between one of them and the bar line
 * behind it.
 */
export declare function listScoreNoteTargets(walk: ScoreWalk, events: readonly number[]): ScoreNoteTarget[];
/**
 * Take one of the grace notes in front of the note at `at` away. The braces
 * go with the last of them.
 */
export declare function removeScoreGraceNote(walk: ScoreWalk, at: number, grace: number): ScoreEdit;
/** Take the grace notes of the chosen notes away. */
export declare function removeScoreGraceNotes(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * Give one of the grace notes in front of a note a note value. The beam they
 * share says it, so one grace note alone has no other than its flag's.
 */
export declare function setScoreGraceValue(walk: ScoreWalk, at: number, grace: number, value: Fraction): ScoreEdit;
/** Whether the grace notes of the chosen notes all have a stroke through them: `{/g}A`. */
export declare function areScoreGracesSlashed(walk: ScoreWalk, targets: readonly number[]): boolean;
/**
 * Draw a stroke through the grace notes of the chosen notes, `{/g}A`: a
 * short grace note that takes no time. When all of them have one, take it
 * away.
 */
export declare function toggleScoreGraceSlash(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
