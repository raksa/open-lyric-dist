import { type ScoreEdit } from './score-edit.js';
import { type ScoreLine } from './score-lexer.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * The words around the staves — title, names, the verses under the music — and
 * the changes written inside a line that belong to one place of one voice.
 */
/**
 * What stands over a score, by the letter of its field: `T` is the title, `T2`
 * every other one, `P` the order its parts are played in.
 */
export declare const SCORE_HEADINGS: readonly ["T", "T2", "C", "A", "R", "O", "P"];
/**
 * What is printed under the music, in this order: verses, the book it is in.
 * There is no letter for the copyright: it has a line `%%abc-copyright`.
 */
export declare const SCORE_ENDNOTES: readonly ["W", "B", "S", "D", "N", "Z", "H", "copyright"];
export type ScoreHeading = (typeof SCORE_HEADINGS)[number] | (typeof SCORE_ENDNOTES)[number];
/**
 * `%` begins a comment; a `\` in front of it does not let it. What an accent
 * is written with, as in `Caf\'e`, is the letter itself then.
 */
export declare const escapeScoreField: (text: string) => string;
export declare const readScoreFieldLine: ({ field, text }: ScoreLine) => string;
/**
 * A history goes on up to the next field. Where an edit took that field away,
 * or wrote a history right in front of the music, the music would be read as
 * more of it: the history moves behind the music then.
 */
export declare function settleScoreHistory<Edit extends ScoreEdit>(before: ScoreWalk, edit: Edit): Edit;
/** Which heading, and which line of it, a line of the score says. */
export declare function findScoreHeadingAt(walk: ScoreWalk, line: number): {
    heading: ScoreHeading;
    row: number;
} | null;
/** What a score says over or under its music, a line each; empty for nothing. */
export declare function readScoreHeading(walk: ScoreWalk, heading: ScoreHeading): string;
/**
 * Write what a score says over or under its music, a line each; no text takes
 * it away.
 */
export declare function setScoreHeading(walk: ScoreWalk, heading: ScoreHeading, text: string): ScoreEdit;
/** The clef in force in front of an event, where a change before it names one. */
export declare const readScoreClefBefore: (walk: ScoreWalk, at: number) => string | null;
/** The clef in force at an event: the last change before it, if there is one. */
export declare const readScoreClefChange: (walk: ScoreWalk, at: number) => string | null;
/**
 * Change the clef of a voice from a note on: `[K:clef=bass]` in front of it, or
 * of the note of the first part, and the first voice on its staff, that begins
 * with it, where others look for it. At the first note it is the clef of the
 * voice. The clef the voice is in already is not said again: it takes a change
 * of it away.
 */
export declare function setScoreClefFrom(walk: ScoreWalk, at: number, clef: string): ScoreEdit;
/**
 * Where that is done which is done at a written change: at what it stands in
 * front of. At the end of its voice, that is the last there is before it.
 */
export declare function findAtScoreField(walk: ScoreWalk, at: number): number | null;
/**
 * Take one written change of key, time, clef or tempo away: the one selected.
 * Under the key that is left every note keeps its sound. A change of time goes
 * in all voices, and the bar lines are set by the time that is left. What it
 * stood in front of is selected then: another change goes to the same place.
 */
export declare function removeScoreField(walk: ScoreWalk, at: number): ScoreEdit;
/** Write something else into the change, or the label, that is selected. */
export declare function setScoreField(walk: ScoreWalk, at: number, value: string): ScoreEdit;
/** Whether an event is a change of clef that nothing is written after yet. */
export declare const isLastScoreClef: (walk: ScoreWalk, at: number) => boolean;
/** Write another clef into the change of it that is selected. */
export declare function setScoreFieldClef(walk: ScoreWalk, at: number, clef: string): ScoreEdit;
/**
 * How many octaves the notes under a clef are above what its lines mean without
 * the 8. `treble_8` is another way to write `treble-8`, and `^8` one for `+8`.
 */
export declare const readScoreClefOctaves: (clef: string) => number;
/**
 * How a voice is written apart from how it sounds: `octaves` a line of the
 * score is drawn higher than it is written, for `octave=1`, and `semitones` a
 * note sounds above what is written: that, the 8 of a clef and `transpose=`
 * together.
 */
export declare function readScoreVoiceShift(walk: ScoreWalk, voice: string, clef: string): {
    octaves: number;
    semitones: number;
};
