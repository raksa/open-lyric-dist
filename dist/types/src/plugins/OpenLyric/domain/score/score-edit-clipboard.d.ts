import { type ScoreDressKind } from './score-edit-dress.js';
import { type ScoreEdit, type ScoreEditRefused, type ScoreNoteInput, type ScorePlace } from './score-edit.js';
import { type ScoreClipBeam } from './score-edit-clip-beams.js';
import { type ScoreSyllableText } from './score-edit-lyrics.js';
import type { ScoreToken } from './score-lexer.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Notes taken from one place of a score and written at another: what copy and
 * paste are made of. A note is copied with all that is written with it, and
 * notes are written the way a person would enter them one after the other, so
 * every bar keeps its length.
 */
/** A note, a group of notes or a rest that was copied. */
export interface ScoreClipNote extends ScoreNoteInput {
    /** What {@link ScoreNoteInput.dress} holds besides the signs of the note. */
    carries?: readonly ScoreDressKind[];
    /** What the verses say under it, the first one first. */
    words?: readonly (ScoreSyllableText | null)[];
    /** How many semitones it sounds above what is written, where it does. */
    shift?: number;
    /** Whether it is one of a tuplet that was not copied whole. */
    isOfTuplet?: boolean;
    /** How it is beamed with what was copied right after it, where it can be. */
    beam?: ScoreClipBeam;
}
/** A tuplet that was copied whole. */
export interface ScoreClipTuplet {
    /** As it is written in front of its notes: `(3`. */
    tuplet: string;
    /** How long it lasts, in whole notes. */
    time: Fraction;
    /** Its notes and rests; the `duration` of each is the one it is written with. */
    notes: readonly ScoreClipNote[];
}
export type ScoreClipItem = ScoreClipNote | ScoreClipTuplet;
/** How long what was copied lasts where it is written as it is. */
export declare const measureScoreClip: (items: readonly ScoreClipItem[]) => Fraction;
/**
 * How many semitones a note sounds above what is written there: its voice may
 * transpose, or its clef carry an 8. `null` among drums, which have no pitch.
 */
export declare function readShift(walk: ScoreWalk, { index, voice }: ScoreEvent): number | null;
/** What was copied as it is written at an event, to sound there as it did. */
export declare function writeAsHeard(walk: ScoreWalk, event: ScoreEvent, item: ScoreClipItem): ScoreClipItem;
/** Copy one note, but for the halves of slurs in `without`. */
export declare function copyScoreNote(walk: ScoreWalk, event: ScoreEvent, duration: Fraction, without: ReadonlySet<ScoreToken>): ScoreClipNote;
/**
 * The notes and rests among `targets`, in the order written, ready to be
 * written again, each with what is written with it: its signs, its grace
 * notes, its chord symbol, its texts, its words, and a tuplet that is there as
 * a whole. They are those of one voice, and of one part of its bars: those of
 * the first of them.
 *
 * A slur or a hairpin is copied where both its ends are; `isMoving` keeps the
 * ends of any, for notes that go somewhere else rather than to be there twice.
 * Of those in `silent` nothing but their time is copied: they are rests then.
 */
export declare function copyScoreNotes(walk: ScoreWalk, targets: readonly number[], { isMoving, silent, }?: {
    isMoving?: boolean;
    silent?: ReadonlySet<number>;
}): ScoreClipItem[];
/**
 * Copy a note, or notes struck together, to be struck once more right after
 * itself. Held over a bar line it is written as several, and copied as the
 * long one it is. Its signs go along; what stands at its place — a chord
 * symbol, a text, a dynamic, a word — holds on, and is not said again.
 */
export declare function copyHeldScoreNote(walk: ScoreWalk, at: number): ScoreClipItem[];
/** What was copied, every note of it so many times as long. */
export declare function scaleScoreClip(items: readonly ScoreClipItem[], factor: Fraction): ScoreClipItem[];
/**
 * Copy some of the notes struck together, named by their places: these alone,
 * each with its finger.
 */
export declare function copyScoreChordNotes(walk: ScoreWalk, at: number, places: readonly number[]): ScoreClipItem[];
/** Copy one of several notes struck together. */
export declare const copyScoreChordNote: (walk: ScoreWalk, at: number, note: number) => ScoreClipItem[];
/**
 * Make room after the last note of a voice — the bar it ends in is filled
 * with rests, or a bar of rests follows — and say where that room begins:
 * behind the notes of `part`, where the last bar has it. In a tune without a
 * time the last bar gets `needed` more, and with `isWhole` as many bars follow
 * as last for that; see {@link extendScore}. `null` for a voice that is not
 * there, or that ends in what cannot be timed.
 */
export declare function openScoreEnd(walk: ScoreWalk, voiceId: string, part?: number, needed?: Fraction, { isWhole }?: {
    isWhole?: boolean | undefined;
}): {
    lines: string[];
    cursor: ScorePlace;
} | null;
/** Tie the notes in front of an event to it, those that `ties` names. */
export declare function tieInto(walk: ScoreWalk, event: ScoreEvent, ties: (place: number) => boolean): ScoreWalk;
/** What is written at the notes and rests of a bar. */
interface ScoreBarDress {
    kinds: Set<ScoreDressKind>;
    /** The verses that have words under them. */
    verses: Set<number>;
}
/** By bar, what is written at some notes and rests besides what is their own. */
export declare function readScoreBarDress(walk: ScoreWalk, events: readonly ScoreEvent[]): Map<number, ScoreBarDress>;
/** What was copied, without the chord symbols, texts or signs in `kinds`. */
export declare function leaveOut(item: ScoreClipItem, kinds: ReadonlySet<ScoreDressKind>): ScoreClipItem;
/**
 * Whether a time is inside a tuplet of the part that `beside` is of, not where
 * one begins or ends. Those of the groups `without` do not count.
 */
export declare function isInsideScoreTuplet(walk: ScoreWalk, beside: ScoreEvent, time: Fraction, without?: ReadonlySet<number>): boolean;
/** What copied notes became: the score, and where each of them begins in it. */
export interface ScoreClipDone {
    walk: ScoreWalk;
    /** The notes and rests written, by their place in {@link ScoreWalk.events}. */
    written: number[];
    /** The one behind the last of them. */
    next: number | null;
}
/** How copied notes are written over what is there. */
export interface ScoreClipOptions {
    /**
     * Whether the notes are repeated: the chord symbols, texts and signs that are
     * there stay, and what the copy has of a kind goes along only into a bar that
     * has none of it over the notes that go.
     */
    isRepeat?: boolean;
    /**
     * Whether the slurs, hairpins and the like over the notes that go do not hold
     * for those that come, which bring their own: see {@link cutScoreSpansAt}.
     */
    cutsSpans?: boolean;
    /** What gives way besides the kinds of things that `items` have. */
    gives?: ReadonlySet<ScoreDressKind>;
}
/**
 * Write `items` one after the other, the first over the event `at`, each over
 * what follows the one before. A bar that is too short is filled up for them,
 * and where the tune ends first, bars are added. All of them are written, or
 * none.
 *
 * The signs and the grace notes of the notes that go, go with them. Of chord
 * symbols, texts and the like, those go of which the copy brings its own, but
 * see {@link ScoreClipOptions}.
 * `isMoving` is for notes that are written elsewhere, not once more: every word
 * that is there goes, and the last one is held on where it was.
 */
export declare function writeScoreClip(walk: ScoreWalk, at: number, items: readonly ScoreClipItem[], { isMoving, isRepeat, cutsSpans, gives, }?: ScoreClipOptions & {
    isMoving?: boolean;
}): ScoreClipDone | ScoreEditRefused;
/** What gives way to `items`: chord symbols, texts and signs, where they have some. */
export declare const listScoreClipKinds: (items: readonly ScoreClipItem[]) => Set<"chords" | "texts" | "signs">;
/**
 * Lift the notes `targets` out of a score, with all that is written with them,
 * and write `items` — copies of them, of other lengths — one after the other
 * from where the first of them was. They are of one part of one voice, and a
 * tuplet among them is there as a whole.
 */
export declare function respaceScoreNotes(walk: ScoreWalk, targets: readonly number[], items: readonly ScoreClipItem[]): ScoreClipDone | ScoreEditRefused;
/**
 * Write what was copied, the first of it over the event `at`; see
 * {@link writeScoreClip}. Chord symbols, texts, dynamics and words that are
 * there give way to those of the copy, and stay where it has none — or stay
 * wherever they are, for notes that are only repeated.
 */
export declare function pasteScoreNotes(walk: ScoreWalk, at: number, items: readonly ScoreClipItem[], how?: ScoreClipOptions): ScoreEdit;
export {};
