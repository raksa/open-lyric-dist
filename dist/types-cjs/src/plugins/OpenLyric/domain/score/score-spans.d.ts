import type { ScoreEdit } from './score-edit.js';
import { type ScoreToken } from './score-lexer.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreEventNote, type ScoreWalk } from './score-walk.js';
/**
 * What reaches from one note to another: slurs, `( … )`, and the signs written
 * in two halves, `!crescendo(! … !crescendo)!`. An edit that takes a note, a
 * bar or a voice away can take one half of them; the other half would be drawn
 * to the end of the line, or stop the drawing altogether. So every edit is
 * followed by {@link settleScoreSpans}, which puts the halves right.
 */
/** A written note, and the event it is of. */
export interface ScoreHeldNote {
    event: ScoreEvent;
    note: ScoreEventNote;
}
/** The note or rest next to one in the same part of its voice; `-1` is before it. */
export declare function findScoreNeighbour(walk: ScoreWalk, { index, voice, part }: Pick<ScoreEvent, 'index' | 'voice' | 'part'>, direction: 1 | -1): ScoreEvent | null;
/**
 * The note or rest that leads into a place of a part, as the music is played:
 * the one in front of it. What leads into the first ending leads into each of
 * the others as well. Nothing does over a bar the part is missing in, nor over
 * the rest of a bar behind a line inside it.
 */
export declare function findScoreLeader(walk: ScoreWalk, { index, voice, part }: Pick<ScoreEvent, 'index' | 'voice' | 'part'>): ScoreEvent | null;
/**
 * The notes or rests that one leads into: the next one of its part, and in
 * front of endings the first of each. The last of an ending leads into none
 * that is in another.
 */
export declare const listScoreFollowers: (walk: ScoreWalk, event: ScoreEvent) => readonly ScoreEvent[];
/**
 * The time from an event to the end of the ending it stands in; `null` where no
 * other ending is written behind that one.
 */
export declare function measureScoreEnding(walk: ScoreWalk, event: ScoreEvent): Fraction | null;
/**
 * All that one note is written as: held over a bar line, or for a length no
 * single note has, it is several of one pitch, tied. Any of them stands for
 * the whole; they come in the order written. Held on into endings, it is in
 * each of them that begins with it.
 */
export declare function listHeldScoreNotes(walk: ScoreWalk, { event, note }: ScoreHeldNote): ScoreHeldNote[];
/**
 * What notes struck together are written as where all of them are held on: each
 * piece, in the order played, through the first ending that goes on with them.
 * Only itself for an event that is not held.
 */
export declare function listHeldScoreEvents(walk: ScoreWalk, event: ScoreEvent): ScoreEvent[];
/** One half, and the event it is written at. */
export interface ScoreSpanHalf {
    event: ScoreEvent;
    token: ScoreToken;
}
/** A slur, or a sign in two halves, from where it begins to where it ends. */
export type ScoreSpan = [start: ScoreSpanHalf, end: ScoreSpanHalf];
/** Text to write over what stands from `start` to `end` in a line. */
interface Change {
    line: number;
    start: number;
    end: number;
    text: string;
}
/** The one name of a sign in two halves, `!<(!` as `!crescendo)!`; else `''`. */
export declare function readScoreSpanName(text: string): string;
/**
 * Where a slur that begins at a note is written: in front of it, and of a
 * staccato dot, as `.(` is the start of a dotted slur.
 */
export declare function findScoreSlurColumn(text: string, { coreStart }: Pick<ScoreEvent, 'coreStart'>): number;
/** Every slur of the score: the half it begins with, and the one it ends with. */
export declare const listScoreSlurs: (walk: ScoreWalk) => [start: ScoreSpanHalf, end: ScoreSpanHalf][];
/** Every hairpin, or other sign in two halves, that is all in one part. */
export declare const listScorePartSigns: (walk: ScoreWalk) => [start: ScoreSpanHalf, end: ScoreSpanHalf][];
/** The slur drawn from one note to another, if there is one. */
export declare function findScoreSlur(walk: ScoreWalk, first: ScoreEvent, last: ScoreEvent): [start: ScoreToken, end: ScoreToken] | null;
/** Which of two events of a voice begins first; 0 for two that sound together. */
export declare const compareScoreEvents: (left: ScoreEvent, right: ScoreEvent) => number;
export declare const isScoreHairpin: (name: string) => boolean;
/** The hairpin that goes the other way. */
export declare const getOtherScoreHairpin: (name: string) => string;
/**
 * The signs of one name that can go over an event: the hairpins of its voice,
 * and the slurs, or other lines from note to note, of its part of the bars.
 */
export declare function listScoreSpans(walk: ScoreWalk, { voice, part }: Pick<ScoreEvent, 'voice' | 'part'>, name: string): {
    spans: ScoreSpan[];
    loose: ScoreSpanHalf[];
};
/** Whether a hairpin ends at the bar line right behind a note: it lasts as long. */
export declare const endsBehindScoreEvent: (walk: ScoreWalk, { event }: ScoreSpanHalf, last: ScoreEvent) => boolean;
/**
 * The slurs, the hairpins or the glissandi some events of a voice have, which
 * a button shows as there, and takes away. Over one note: of those that begin
 * or end at it or go over it, the innermost. Over several: the one with just
 * these ends, or else the slurs among them, where those leave none of the notes
 * out. A glissando is theirs, too, where it goes over all of them, or else lies
 * among them; so is a hairpin, unless one of its ends is one of theirs: the
 * button makes that one as long as they are. A bar line has what begins or ends
 * at it.
 */
export declare function findScoreSpansAt(walk: ScoreWalk, events: readonly ScoreEvent[], name: string): ScoreSpan[];
/**
 * The slurs that begin where a passage begins, or end where it ends: drawn over
 * the passage, a slur is one of these made longer or shorter, or both of them in
 * one. Where several begin or end there, it is the longest that lies among the
 * notes, or else the shortest of those that go on beyond them.
 */
export declare function findScoreSlursBeside(walk: ScoreWalk, first: ScoreEvent, last: ScoreEvent): ScoreSpan[];
/**
 * Whether a slur from one note to another would cross one that is there: begin
 * under it and end after it, or the other way round. The notation has no way
 * to write that — the first `)` always ends the slur that began last.
 */
export declare function crossesScoreSlur(walk: ScoreWalk, first: ScoreEvent, last: ScoreEvent): boolean;
/** Where a slur or another sign over several notes is seen: its ends, by event. */
export interface ScoreSpanEnds {
    /** The note it begins at; `null` where that is in a line of music before. */
    from: number | null;
    /** The note it goes to; `null` where that is in a later line. */
    to: number | null;
    /** A note under it, where it only passes over a line. */
    under?: number | null;
}
/**
 * The slur — or the hairpin, the glissando — that is drawn from one event to
 * another. Over the end of a line it is drawn in pieces, each with one end of
 * it at most.
 */
export declare function findScoreSpan(walk: ScoreWalk, name: string, { from, to, under }: ScoreSpanEnds): [start: ScoreSpanHalf, end: ScoreSpanHalf] | null;
/**
 * What runs over a note or rest, from its first note to its last: `slur`, and
 * the signs in two halves by name — `crescendo`, `glissando`.
 */
export declare function listScoreSpansOver(walk: ScoreWalk, event: ScoreEvent): string[];
/** The halves written with `events` whose other half is not written with them. */
export declare function findSplitScoreSpans(walk: ScoreWalk, events: ReadonlySet<ScoreEvent>): Set<ScoreToken>;
/** Halves of slurs, and of other signs, that do not do what they should. */
export declare function findLooseScoreSpans(walk: ScoreWalk): {
    slurs: ScoreToken[];
    signs: ScoreToken[];
    /** For all of them, the lines they are in, by token. */
    lineOf: Map<ScoreToken, number>;
};
/**
 * The score with every tie behind the note it leads from. One can be written
 * in front of the note it leads to as well, `A4 | -A4`, and is drawn and heard
 * all the same; no edit has to know of it. No event is another one by that.
 */
export declare function moveScoreTiesBack(walk: ScoreWalk): ScoreWalk;
/**
 * How a dotted tie is written as a plain one: right behind its note. A blank
 * the dotted one has in front of it goes behind the plain one.
 */
export declare function plainScoreTie(tokens: readonly ScoreToken[], index: number): Omit<Change, 'line'>;
/** In front of the other signs of a note: one that ends there comes first. */
export declare function findFirstSignColumn(walk: ScoreWalk, event: ScoreEvent): number;
/**
 * What an edit leaves of slurs and hairpins, put right: a slur that began or
 * ended at a note that is a rest now reaches to the note next to it, and so
 * does a hairpin whose note another was written over. One with nothing left to
 * span goes, also where one held note is all it has, and so does a half whose
 * other half is gone. Hairpins of one kind
 * that came to stand in one another are one; of one that goes the other way,
 * the new one takes the place. A dotted tie that a bar line or a sign came into
 * is drawn through.
 * Where the score had such halves before the edit, they are the author's.
 */
export declare const settleScoreSpans: <Edit extends ScoreEdit>(before: ScoreWalk, edit: Edit) => Edit;
export {};
