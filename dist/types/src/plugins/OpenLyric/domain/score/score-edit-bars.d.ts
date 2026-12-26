import { type ScoreEdit, type ScoreMeantNotes, type ScorePlace } from './score-edit.js';
import { type ScoreBoundary, type ScoreBoundaryMarks } from './score-boundaries.js';
import { type ScoreTempo } from './score-tempo.js';
import { type ScoreEvent, type ScoreVoice, type ScoreWalk } from './score-walk.js';
/** The bar lines the editor offers. */
export declare const SCORE_BAR_LINES: string[];
/**
 * Change what a bar line looks like; the ending it opens stays. Asked of a
 * note, it is the line its bar ends with — written, where the bar had none.
 */
export declare function setScoreBarLine(walk: ScoreWalk, at: number, symbol: string): ScoreEdit;
type BoundaryChange = (marks: ScoreBoundaryMarks, boundary: ScoreBoundary) => ScoreBoundaryMarks;
/** Say something else at the boundary `number`, in every voice. */
export declare function changeScoreBoundary(walk: ScoreWalk, number: number, event: ScoreEvent, change: BoundaryChange): ScoreEdit;
/** Whether a repeat starts at the bar of `at`, or ends with it. */
export declare function hasScoreRepeat(walk: ScoreWalk, at: number, side: 'start' | 'end'): boolean;
/**
 * Begin a repeat at the bar of `at`, or end one with it — and take the sign
 * away where it stands already. On a bar line, the sign goes on that line.
 */
export declare function toggleScoreRepeat(walk: ScoreWalk, at: number, side: 'start' | 'end'): ScoreEdit;
/** The bar line a boundary is left with once no repeat ends there. */
export declare const getPlainScoreLine: (walk: ScoreWalk, number: number) => string;
/**
 * Open an ending — the first, the second — at the bar of `at`; on a bar line,
 * at the bar behind it. One that opens inside the bar in front of `at` is
 * changed there, and one that stopped at this bar goes on over it.
 *
 * Without a number, the bar is in no ending: one that opens at it goes, and one
 * that comes from a bar before stops in front of it.
 */
export declare function setScoreEnding(walk: ScoreWalk, at: number, ending: string): ScoreEdit;
/** What opens an ending, and the first and the last of the bars it is over. */
export interface ScoreEndingReach {
    opener: ScoreEvent;
    /** Whether it opens behind some of the notes of the first of them. */
    isInside: boolean;
    first: number;
    last: number;
}
/**
 * How far the ending goes that opens at an event — or that is over it: where a
 * line of music begins under it, its bracket is known by the first note there.
 */
export declare function findScoreEndingReach(walk: ScoreWalk, at: number): ScoreEndingReach | null;
/**
 * Have the ending that opens at `at` begin, or end, a bar earlier (`-1`) or
 * later. It is over one bar at least. Its bracket is drawn over thin bar lines
 * and no others: up to a repeat, or up to the next ending, it can go.
 */
export declare function moveScoreEnding(walk: ScoreWalk, at: number, side: 'start' | 'end', direction: 1 | -1): ScoreEdit;
/** The number or the words of the ending `at` is under; `''` for none. */
export declare function readScoreEnding(walk: ScoreWalk, at: number): string;
/**
 * Add `count` bars of rests in front of the bar of `at`, or after it, in every
 * voice: each a bar to write in. A voice that rests there for several bars
 * already, as one sign, rests that much longer. They are part of the repeat or
 * the ending that bar is in; behind the last bar of the score, an ending stays
 * over the bars it has.
 */
export declare function insertScoreBar(walk: ScoreWalk, at: number, where: 'before' | 'after', count?: number): ScoreEdit;
/**
 * Take bars out of every voice: those of the chosen events, and the ones
 * between them. The time they held goes with them.
 */
export declare function deleteScoreBars(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * What an edit leaves that took the events `dropped` out of the lines of a
 * score: the lines nothing is left on go, and the words that stood under them.
 * `places` are where they are then.
 */
export declare function dropEmptyScoreLines(walk: ScoreWalk, lines: readonly string[], dropped: ReadonlySet<number>, places?: readonly ScorePlace[]): {
    lines: string[];
    places: ScorePlace[];
};
/**
 * How many bars the rest `at` is: 4 for `Z4`, 1 for the rest of an empty bar.
 * `null` for one that shares its bar with notes, and for anything else.
 */
export declare function readScoreRestBars(walk: ScoreWalk, at: number): number | null;
/**
 * Make a rest of several bars, or that of an empty bar, `count` bars long. The
 * bars come and go in every voice: where another has music, bars of rests are
 * written after it; bars that go must be empty in all of them.
 */
export declare function setScoreRestBars(walk: ScoreWalk, at: number, count: number): ScoreEdit;
/**
 * Write a field at the top of a score, in its place among the others; no
 * value takes the line away.
 */
export declare function setScoreHeaderField(lines: readonly string[], name: string, value: string): string[];
/**
 * Write `value` into changes of key, clef, time or tempo as they stand — or
 * what it says for each: what comes after them stays as it is written. No value
 * takes them away. The first of them is the one that is selected.
 */
export declare function rewriteScoreChanges(walk: ScoreWalk, changes: readonly ScoreEvent[], value: string | ((change: ScoreEvent) => string)): {
    lines: string[];
    select: ScorePlace[];
};
/** What a field at the top of the score says; `null` where it has no such line. */
export declare function readScoreHeaderField(walk: ScoreWalk, name: string): string | null;
/**
 * The line in front of the music that says `P:`. In front of the key of the
 * score it is the order its parts are played in, `AABB`; without one, or
 * behind it, it is the label of the first bar. `-1` for no such line.
 */
export declare function findScorePartLine({ lines }: Pick<ScoreWalk, 'lines'>, isOrder: boolean): number;
/**
 * Spell the notes of `lines` so that each sounds as it does in `walk`: the
 * same notes in each part of a voice, in the same order, under another key. An
 * accidental the old key called for and the new one makes needless goes. Where
 * notes are gone, `kept` are the events there still are.
 */
export declare function keepScoreSound(walk: ScoreWalk, lines: string[], kept?: readonly ScoreEvent[]): string[];
/**
 * Set the key the score is written in, in the score itself; no key leaves it
 * to the song, and one it is in already is not said again. Every note keeps
 * its sound: the ones the new key would change get an accidental.
 */
export declare function setScoreKey(walk: ScoreWalk, key: string): ScoreEdit;
/**
 * Whether all voices rest through a bar. Where only some of them do, their
 * rests keep the time the others play: a bar of rests made shorter would let
 * what follows it in its voice come too early.
 */
export declare const isSilentScoreBar: (walk: ScoreWalk, number: number) => boolean;
/** Whether an event is a change of time: one that names none changes nothing. */
export declare const isScoreTimeChange: ({ field }: ScoreEvent) => boolean;
/** The bar a written change holds from: behind notes of a bar, it is the next. */
export declare const findScoreChangeBar: (walk: ScoreWalk, event: ScoreEvent) => number;
/**
 * The bar up to which a time holds that is set in front of the bar `from`: the
 * next one with a change of time written in front of it, whatever that says, or
 * in another time in some voice. Behind the last bar where there is none.
 */
export declare function findScoreTimeEnd(walk: ScoreWalk, from: number): number;
/**
 * Set the time the score is written in, in the score itself; no time leaves
 * it to the song, and one it is in already is not said again. Up to where the
 * time changes next, bars that hold nothing but rests are filled anew; the
 * others stay as they are written — `setScoreTime` of `score-edit-rebar.ts`
 * sets their bar lines by the new time as well.
 */
export declare function setScoreMeter(walk: ScoreWalk, time: string): ScoreEdit;
/**
 * Set the tempo of the score, in the score itself; none leaves it to the song.
 * One that is written in front of the first bar would hold there instead.
 */
export declare function setScoreTempo(walk: ScoreWalk, tempo: string): ScoreEdit;
/** What a score can change, or say, from a bar on. */
export type ScoreChangeName = 'K' | 'M' | 'P' | 'Q';
/** Those that hold from a bar on. A label stands over its note alone. */
type ScoreBarChangeName = Exclude<ScoreChangeName, 'P'>;
/**
 * The change that holds for a voice after the first `count` events of a score:
 * the last one of its key (`K`) or time (`M`). One with a line of its own
 * holds for every voice, wherever it stands.
 */
export declare const findScoreChange: (walk: ScoreWalk, name: "K" | "M", voice: string, count: number) => ScoreEvent | null;
/**
 * What an edit leaves that took the notes `gone` out of a score, without the
 * changes of clef, key, time and tempo that say nothing there any more: of
 * those that stand side by side now, the last one of a kind is left, and only
 * where it changes something. `places` are where they are then.
 */
export declare function dropPassedScoreChanges(walk: ScoreWalk, left: {
    lines: string[];
    places: ScorePlace[];
}, gone: ReadonlySet<number>): {
    lines: string[];
    places: ScorePlace[];
};
/**
 * What a change in front of the bar of `at` says; `null` where there is none.
 * Of a key and a time it is that of the voice of `at`.
 */
export declare function readScoreChange(walk: ScoreWalk, at: number, name: ScoreBarChangeName): string | null;
/**
 * Where to read what holds at an event. A change made at a bar line is one of
 * the bar behind it: there it is the first note or rest of that bar. Any other
 * event is the place itself, and so is a line with no bar behind it.
 */
export declare function findScoreEventFrom(walk: ScoreWalk, at: number): number;
/**
 * The time (`M`) or the tempo (`Q`) that is written at a bar, for the box that
 * shows it: the change in front of the bar or, in the first one and with
 * nothing selected, that of the score itself. `null` where none is.
 */
export declare function readScoreOwnChange(walk: ScoreWalk, at: number | null, name: 'M' | 'Q'): string | null;
/** What the boxes for the tempo show at a bar: empty where none is written. */
export declare const readScoreTempo: (walk: ScoreWalk, at: number | null) => ScoreTempo;
/**
 * The tempo at a bar as its boxes have it now, to be written there: what they
 * do not show, and what nobody has changed, stays as it is. `''` is none.
 */
export declare const writeScoreTempo: (walk: ScoreWalk, at: number | null, tempo: ScoreTempo) => string;
/**
 * The key in force at an event, as it is written: `F#m`, `none`. The song's
 * where the score names none, and `''` where neither does.
 */
export declare function readScoreKey(walk: ScoreWalk, at: number | null): string;
/** Whether a change of key says what is in force in front of it already. */
export declare const isScoreKeyInForce: (walk: ScoreWalk, { index, voice }: ScoreEvent, key: string) => boolean;
/**
 * The change of key that stands inside the bar of a note, in front of it: it
 * is what holds there, whatever is written in front of the bar. At the bar
 * line, it is the bar behind it that is meant, and there none is passed yet.
 */
export declare function findScoreKeyInside(walk: ScoreWalk, at: number): number | null;
/**
 * A change as it is written: a bracket would end a label, a `%` cut it off,
 * and a time may be typed another way.
 */
export declare const cleanScoreChange: (name: ScoreChangeName, value: string) => string;
/** Why a change cannot say `value`; `null` where it can. */
export declare function refuseScoreChange(name: ScoreChangeName, value: string): string | null;
/**
 * Change the key (`K`), the time (`M`) or the tempo (`Q`) from the bar of
 * `at` on: `[K:D]` in front of the bar. A key and a time are written in every
 * voice that is not in them already — or, with `isStaffAlone`, in those on the
 * staff of `at`; a tempo is the tune's, and is written once, in the first. No
 * value takes such a change away, and so does what is in force in front of it.
 * Under a new key every note keeps its sound. At the first bar of all staves
 * they are the key and the time of the score.
 */
export declare function setScoreChange(walk: ScoreWalk, at: number, name: ScoreBarChangeName, value: string, isStaffAlone?: boolean): ScoreEdit;
/** The clefs the editor offers, as the notation names them. */
export declare const SCORE_CLEFS: string[];
/**
 * The clef a voice is written in, as the score declares it: that of its staff,
 * where it shares one.
 */
export declare function readScoreClef(walk: ScoreWalk, voice: string): string;
/**
 * Write a voice in another clef, and with it all that is on its staff; the one
 * it is in already is not said again. The notes stay the notes they are.
 */
export declare function setScoreClef(walk: ScoreWalk, voice: string, clef: string): ScoreEdit;
/**
 * Write the bars anew that `isBar` names and that hold nothing but rests,
 * each as the one rest of a whole bar — or the fewest its time takes.
 */
export declare function tidyScoreRestBars(walk: ScoreWalk, isBar: (number: number, voice: ScoreVoice) => boolean): string[];
/**
 * Clear notes: each leaves a rest of its length, or the others it is struck
 * together with, where `only` some of those are meant. A bar that is cleared
 * from its first note on, and has none left, is the one rest of a whole bar
 * again.
 */
export declare function clearScoreNotes(walk: ScoreWalk, indexes: readonly number[], only?: ScoreMeantNotes): ScoreEdit;
/** The names the voices of a score go by. */
export declare function listScoreVoices(walk: ScoreWalk): string[];
/**
 * The lines of a score in which each voice that is named, and has no music
 * yet, has rests to write over beside the others. `null` where none is.
 */
export declare function startScoreVoices(walk: ScoreWalk): string[] | null;
/**
 * Add a voice on a staff of its own, with the bars of the longest voice, all
 * rests. Music that has no name so far gets one.
 */
export declare function addScoreVoice(walk: ScoreWalk, clef?: string): ScoreEdit;
/** Take a voice out of the score, with its music and its words. */
export declare function removeScoreVoice(walk: ScoreWalk, id: string): ScoreEdit;
export {};
