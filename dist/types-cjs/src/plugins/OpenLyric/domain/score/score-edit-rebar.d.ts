import { type ScoreEdit } from './score-edit.js';
import { type ScoreMeter } from './score-time.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Begin a new bar at the note or rest `at`: a bar line is written in front
 * of it, in every voice at the same time of the bar. One that has a line there
 * already stays as it is. A note that sounds through that time in another
 * voice is written as two, tied, and a dotted pair as two notes with their own
 * lengths; a tuplet is not parted.
 */
export declare function splitScoreBar(walk: ScoreWalk, at: number): ScoreEdit;
/**
 * Change what a bar line looks like, as {@link setScoreBarLine} does. A line
 * that divides nothing yet, `.|` or `[|]`, does from now on: the bar is
 * parted there, in every voice.
 */
export declare function drawScoreBarLine(walk: ScoreWalk, at: number, symbol: string): ScoreEdit;
/**
 * Join the bar of `at` with the one after it, or with all as far as that of
 * `to`: the bar line between them goes, in every voice, and two notes that were
 * tied over it are one. A repeat sign and an ending stay — they are taken away
 * as what they are, first. Where the bar line ended a line of music, the bar is
 * brought together on that line. A line that divides nothing is just taken
 * away.
 */
export declare function joinScoreBars(walk: ScoreWalk, at: number, to?: number): ScoreEdit;
/**
 * Take the bar line `at` away for what it is. One that opens an ending opens
 * none then, and one that repeats is a plain one: of `:|2` the 2 goes first,
 * and its repeat stays. What is written in front of the first bar of a line
 * goes; and a plain one joins the two bars it stands between.
 */
export declare function removeScoreBarLine(walk: ScoreWalk, at: number): ScoreEdit;
/**
 * Set the bar lines anew, by the time signature: from the bar of `at` to
 * where the time changes next, or in the whole score for `null`. Bars that
 * are as long as their time says stay as they are, and a pickup stays a
 * pickup; of times that take turns, a new bar has the one whose turn it is. A
 * bar the music does not fill is filled up with rests: the last one, and the
 * one in front of another time or of bars of rests. Before that, the voices are
 * made to match: one that alone lacks a bar line gets it, and a bar that lacks
 * time in a single voice is filled up.
 *
 * Repeat signs, endings and double bar lines keep their place among the
 * notes, and so does a change of time: the music after one of them is barred
 * from there. A line of the score still ends at a bar line — the notes that
 * end its last bar come up to it from the next line. A note a bar line had
 * parted is one note again where that line goes. Where a bar has several parts,
 * each of them is barred by itself, and one that has nothing in a bar is not
 * written there.
 */
export declare function rebarScore(walk: ScoreWalk, at: number | null): ScoreEdit;
/**
 * The time in force where {@link setScoreTime} sets another one: that of the
 * bar an event stands in, and of the bar behind a bar line — as the voice of
 * the event has it, whose staff may have a time of its own.
 */
export declare function readScoreTime(walk: ScoreWalk, at: number | null): ScoreMeter | null;
/**
 * Set the time the score is written in — or, with `at`, change it from the bar
 * of that note on, from the one behind it for a bar line; no `time` takes such a
 * change away — and set the bar lines by it, as {@link rebarScore} does. It
 * holds up to the next change of time that is written, whatever that says; one
 * that says nothing new any more goes, and the bars behind it are set anew with
 * the others where the music goes on over it: a note held there is whole again.
 * Bars of rests are written anew, as long as a bar now is; where the new time
 * counts another beat, the short notes are beamed by it. Where the bar lines
 * cannot be set — one would part a tuplet — the bars stay as they are, for the
 * person editing to settle.
 */
export declare function setScoreTime(walk: ScoreWalk, at: number | null, time: string): ScoreEdit;
/**
 * Set the time of one staff alone, that of `at`, from its bar on: `6/8` below
 * `3/4`. Its bars stand below those of the others, so they have to be as long;
 * the bar lines stay. Where the new time counts another beat, the short notes
 * of the staff are beamed by it. No `time` takes such a change away.
 */
export declare function setScoreStaffTime(walk: ScoreWalk, at: number, time: string): ScoreEdit;
