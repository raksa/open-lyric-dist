import { type ScoreHeading } from './score-edit-fields.js';
import { type ScoreMark } from './score-edit-marks.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScoreToken } from './score-lexer.js';
import { type ScoreSpanEnds } from './score-spans.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * What stands on a score besides its notes, one thing at a time: a word, a
 * chord symbol, a slur, a line of the title. Whoever presses one on the paper
 * means that one. Here it is read, written anew, and taken away — and nothing
 * else with it.
 */
/** What reaches from one note to another. */
export type ScoreSpanName = 'tie' | 'slur' | 'crescendo' | 'diminuendo' | 'glissando';
/** One thing on a score that is no note. An `event` is the one it is at. */
export type ScoreSign = 
/** The word of a verse under a note. */
{
    type: 'word';
    event: number;
    verse: number;
}
/**
 * A line of the texts on one side of a note, `^`, `_`, `<`, `>` or `@` — or
 * of its chord symbols, where `side` is empty — counted through all of them.
 */
 | {
    type: 'text';
    event: number;
    side: string;
    row: number;
}
/** A sign, by the names the notation may have for it. */
 | {
    type: 'mark';
    event: number;
    names: readonly string[];
}
/** The accidental of one note of an event, or of one of its grace notes. */
 | {
    type: 'accidental';
    event: number;
    note: number;
    isGrace: boolean;
}
/** `step` is the line or space of a tie, in steps above middle C. */
 | ({
    type: 'span';
    name: ScoreSpanName;
    step?: number;
} & ScoreSpanEnds) | {
    type: 'tuplet';
    event: number;
} | {
    type: 'ending';
    event: number;
}
/** A change of clef, key, time or tempo in the music, or a label. */
 | {
    type: 'change';
    event: number;
}
/** A line of what stands over the score or under it. */
 | {
    type: 'heading';
    heading: ScoreHeading;
    row: number;
}
/**
 * What has a line of its own between the music: a text, a title, a rule. Of
 * a block of text, `row` is the line of it.
 */
 | {
    type: 'line';
    line: number;
    row: number;
} | {
    type: 'voice';
    voice: string;
    setting: 'name' | 'subname';
}
/** The number of a bar, which every other one stands and goes with. */
 | {
    type: 'number';
}
/** What a staff begins with, as the top of the score or the song says it. */
 | {
    type: 'start';
    field: 'clef' | 'key' | 'time' | 'tempo';
    event: number | null;
};
/** The note, rest or bar line a sign is at; `null` for one that is at none. */
export declare function getScoreSignEvent(sign: ScoreSign): number | null;
/** A sign in another reading of the score: `follow` says where an event is there. */
export declare function moveScoreSign(sign: ScoreSign, follow: (event: number) => number): ScoreSign;
/** Whether two are the same thing of one reading of the score. */
export declare const isSameScoreSign: (one: ScoreSign | null, other: ScoreSign | null) => boolean;
/** The line of a text by a note that a sign means. */
export interface TextLine {
    event: ScoreEvent;
    token: ScoreToken;
    /** What says where the text stands, as it is written. */
    head: string;
    /** The lines of the text, with what parts them in between. */
    pieces: string[];
    /** Which of the pieces it is. */
    piece: number;
}
export declare function findTextLine(walk: ScoreWalk, { event: at, side, row }: Extract<ScoreSign, {
    type: 'text';
}>): TextLine | null;
/**
 * The sign at an event that goes by one of `names`, in front of it or of one
 * of the notes struck together. Between grace notes none is drawn.
 */
export declare function findMark(walk: ScoreWalk, event: ScoreEvent | undefined, names: readonly string[]): ScoreToken | null;
/**
 * What a sign says, for one that can be written anew where it stands; `null`
 * for one that is chosen, not written — a clef, a slur, a dynamic.
 */
export declare function readScoreSign(walk: ScoreWalk, sign: ScoreSign): string | null;
/** Whether there is still what a sign means. */
export declare function hasScoreSign(walk: ScoreWalk, sign: ScoreSign): boolean;
/**
 * Write something else where a sign stands; no text takes it away. A sign that
 * says nothing by itself is left as it is.
 */
export declare function writeScoreSign(walk: ScoreWalk, sign: ScoreSign, typed: string): ScoreEdit;
/** Take away what stands on the score there, and nothing else. */
export declare function removeScoreSign(walk: ScoreWalk, sign: ScoreSign): ScoreEdit;
/** What is copied of a sign: what it says, to be written at another note. */
export type ScoreSignClip = 
/** With the hyphen that leads on, where it has one. */
{
    type: 'word';
    text: string;
}
/** Of a chord symbol, how many semitones above its writing it sounds. */
 | {
    type: 'text';
    side: string;
    text: string;
    shift?: number;
} | {
    type: 'mark';
    mark: ScoreMark;
};
/** Copy a word, a text or a sign; `null` for what is only where it stands. */
export declare function copyScoreSign(walk: ScoreWalk, sign: ScoreSign): ScoreSignClip | null;
/** Write what was copied of a sign at other notes: a word under the first of them. */
export declare function pasteScoreSign(walk: ScoreWalk, targets: readonly number[], clip: ScoreSignClip, verse?: number): ScoreEdit;
