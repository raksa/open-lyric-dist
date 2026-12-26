import { type ScoreNewDress } from './score-edit.js';
import { type ScoreToken } from './score-lexer.js';
import type { ScoreEvent, ScoreWalk } from './score-walk.js';
/**
 * What is written with a note besides the note: its signs and grace notes, the
 * chord symbol and the texts by it, the slurs that begin and end at it. A note
 * that is copied or moved takes it along, and gives up its place's own.
 */
/**
 * What may be written with a note without being the note's: the chord symbol
 * and the texts at that place, the signs a rest could have as well — a
 * dynamic, a fermata — and slurs. A sign that says how the note is played,
 * and its grace notes, are always the note's.
 */
export type ScoreDressKind = 'chords' | 'texts' | 'signs' | 'slurs';
export declare const SCORE_DRESS_KINDS: ReadonlySet<ScoreDressKind>;
/** What a note carries, as it can be written again. */
export interface ScoreDress extends Required<Omit<ScoreNewDress, 'isStemless'>>, Pick<ScoreNewDress, 'isStemless'> {
    /** The kinds of things in it that are not the note's own. */
    carries: ScoreDressKind[];
}
/**
 * Read what is written with an event, but for the tokens in `without`. A
 * letter the score gives a meaning of its own, `U: W = !trill!`, is read as
 * that: where the note goes, the letter may mean nothing.
 */
export declare function readScoreDress(walk: ScoreWalk, event: ScoreEvent, without?: ReadonlySet<ScoreToken>): ScoreDress;
/** What is written with a note, its chord symbols so many semitones away. */
export declare function moveScoreDressChords(dress: ScoreNewDress, semitones: number): ScoreNewDress;
/**
 * What is written with a note, as {@link readScoreDress} reads it, without the
 * things of some kinds.
 */
export declare function leaveOutOfScoreDress(dress: ScoreNewDress, kinds: ReadonlySet<ScoreDressKind>): ScoreNewDress;
/**
 * Take what is written with events away: the signs of their notes and their
 * grace notes, and of the rest what `kinds` names. The events stay what and
 * where they are. Where it `keepsGraces`, the grace notes of an event stay as
 * well. With `keepsNotes`, only what `kinds` names goes; what is in `without`
 * stays in any case.
 */
export declare function stripScoreEvents(walk: ScoreWalk, targets: readonly number[], kinds: ReadonlySet<ScoreDressKind>, { keepsGraces, keepsNotes, without, }?: {
    keepsGraces?: (event: ScoreEvent) => boolean;
    keepsNotes?: boolean;
    without?: ReadonlySet<ScoreToken>;
}): string[];
