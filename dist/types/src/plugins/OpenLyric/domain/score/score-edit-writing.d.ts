import { type ScoreTupletKind } from './score-edit-tuplets.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScorePitch } from './score-pitch.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * What is done while notes are written one after the other: a tuplet to be
 * filled, the last note held on, a slur that goes on with every note, the last
 * note taken back, or notes given new pitches one by one.
 */
/** The place the next note goes: in a voice, and in a part of its bars. */
export interface ScoreWritingPlace {
    /**
     * The event it is written over; `null` behind the last one, where the score
     * grows. The line that ends a bar that is too short stands for the time the
     * bar lacks: the note goes in front of it.
     */
    at: number | null;
    voice: string;
    part: number;
}
/**
 * The lines of a score with rests where there is no staff to write on yet: in
 * one without any music, and for each voice that is named and has none. `null`
 * where nothing is missing.
 */
export declare const startEmptyScore: (walk: ScoreWalk) => string[] | null;
/**
 * A bar of rests for a score without music, to be written over: one in each
 * voice it names, behind all it says already.
 */
export declare function startScore(walk: ScoreWalk): string[];
/**
 * Let a score grow where a voice of it ends: a bar of rests follows, or the
 * last one is filled up with them, and the first of them is where something
 * can be written in `part`. In a tune without a time the last one gets
 * `needed` more. `null` where the voice ends in what cannot be timed.
 */
export declare function openScorePlace(walk: ScoreWalk, voice: string, part?: number, needed?: Fraction): {
    walk: ScoreWalk;
    at: number;
} | null;
/**
 * The score with something to write over at a place that has nothing yet: where
 * it ends, and in front of the line that ends a bar that is too short. `null`
 * for any other place, and where nothing can come there. `needed` is how long
 * that lasts which comes there: a tune without a time grows by it, and without
 * it by a bar.
 */
export declare const openScoreRoom: (walk: ScoreWalk, { at, voice, part }: ScoreWritingPlace, needed?: Fraction) => {
    walk: ScoreWalk;
    at: number;
} | null;
/**
 * Make an edit at such a place, where there is room for it first: `needed` is
 * how long that lasts which it writes there, see {@link openScoreRoom}.
 */
export declare function editAtScorePlace(walk: ScoreWalk, place: ScoreWritingPlace, edit: (walk: ScoreWalk, at: number) => ScoreEdit, needed?: Fraction): ScoreEdit;
/**
 * The note a line or a space of the staff stands for at an event: what the bar
 * has made of it so far, or what the key has there. In front of a bar line it
 * is said which `part` of the bar is meant.
 */
export declare function getScorePitchAt(walk: ScoreWalk, at: number, step: number, part?: number): ScorePitch;
/**
 * The note a key of a piano stands for where one is written: by the name an
 * accidental gives it in this bar, or else by the one it has in the key.
 */
export declare function spellScoreMidi(walk: ScoreWalk, place: ScoreWritingPlace, midi: number): ScorePitch;
/** The note or rest in front of such a place, in the part that is written. */
export declare function findBeforeScorePlace(walk: ScoreWalk, { at, voice, part }: ScoreWritingPlace): ScoreEvent | null;
/**
 * Write a tuplet of rests, `duration` long, over what is there: its notes are
 * written next, the first one over the first rest.
 */
export declare function enterScoreTuplet(walk: ScoreWalk, place: ScoreWritingPlace, kind: ScoreTupletKind, duration: Fraction): ScoreEdit;
/** Write the note before such a place once more, tied to it: it is held on. */
export declare function holdScoreNote(walk: ScoreWalk, place: ScoreWritingPlace, duration: Fraction): ScoreEdit;
/** A slur that goes on with every note that is written. */
export interface ScoreGrowingSlur {
    voice: string;
    part: number;
    /** When its first note begins, in whole notes from the start of the voice. */
    start: Fraction;
    /** When the note it ends at now begins; `null` while it has only the first. */
    end: Fraction | null;
}
/** Take a slur on to a note that was just written: `edit`, and the slur with it. */
export declare function growScoreSlur(edit: ScoreEdit, { voice, part, start, end }: ScoreGrowingSlur, next: Fraction, defaults: ScoreWalk['defaults']): ScoreEdit;
/**
 * Take back the note in front of such a place, all of it where it is held:
 * there is a rest again, and the next note goes there. Over a rest the place
 * only goes back.
 */
export declare function eraseBeforeScorePlace(walk: ScoreWalk, place: ScoreWritingPlace): ScoreEdit;
/**
 * Write other notes in the place of those of an event, or none, for a rest:
 * how long they last and what is written with them stays, and so do its ties
 * where it is held. The next note of the part is where it goes on.
 */
export declare function replaceScorePitches(walk: ScoreWalk, at: number, pitches: readonly ScorePitch[]): ScoreEdit;
