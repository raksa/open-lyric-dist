import { type ScoreEdit, type ScoreNoteTarget } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Notes that move with the key, and notes that get another name: what a score
 * sounds like in another key, and what a sound is called.
 */
/** Which way the notes go to another key: the shorter one, or always one. */
export type ScoreKeyWay = 'nearest' | 'up' | 'down';
/**
 * Write another key, and move the music into it: every note, and the chord
 * symbols over them. Without `at` that is the whole score, with each change
 * of key in it; with one, what comes from its bar on to the next change; and
 * with a change of key, what comes after that. The music keeps its mode: in
 * E minor it goes to F sharp minor where the key signature of A major is asked
 * for. No key moves it to the song's, or to the one in force in front of the
 * change that is taken away.
 *
 * With `isStaffAlone` only the staff of `at` moves, as the part of a clarinet
 * has to: from the first bar on all of it, with each change of key in it.
 */
export declare function transposeScore(walk: ScoreWalk, at: number | null, key: string, way: ScoreKeyWay, isStaffAlone?: boolean): ScoreEdit;
/**
 * Give notes the next name their sound has: F sharp becomes G flat, and with
 * the next press F sharp again. Notes that are tied are one note, and stay
 * so. Of several notes only those are meant that have an accidental, or are
 * altered by the key — unless none of them is. No note goes to the line another
 * one of its chord is on: D flat and D would be one head with two signs.
 */
export declare function respellScoreNotes(walk: ScoreWalk, targets: readonly ScoreNoteTarget[]): ScoreEdit;
