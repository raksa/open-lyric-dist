import { type ScoreClipNote } from './score-edit-clipboard.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * What is copied of a voice besides its notes: the chord symbols and texts on
 * beats that no note begins on, the clefs it changes to, and whether anything
 * else sounds in that time. With them a copy looks and sounds like what was
 * copied, wherever it is written.
 */
/** What stands on a beat that none of the copied notes begins on. */
export interface ScoreClipBeat {
    start: Fraction;
    /** A rest nobody sees, with what is written at it. */
    rest: ScoreClipNote;
}
/** A clef that is changed to. */
export interface ScoreClipClef {
    start: Fraction;
    clef: string;
}
/** Every `start` in it is how long after the start of what was copied it is. */
export interface ScoreClipFrame {
    /** When the voice begins in what was copied. */
    start: Fraction;
    /** How long it goes on from there, in whole notes. */
    time: Fraction;
    /**
     * Whether the copy has all that sounds in the voice in that time. For one note
     * alone, it is the whole of its bars as well.
     */
    isWhole: boolean;
    beats: readonly ScoreClipBeat[];
    /** The clef the voice begins in there, and those that come after it. */
    clef: string;
    clefs: readonly ScoreClipClef[];
}
/** From when to when, in whole notes from the start of a voice. */
export type ScoreClipTime = readonly [from: Fraction, to: Fraction];
/** A note or a rest, and when it begins. */
export interface ScoreTimedEvent {
    event: ScoreEvent;
    onset: Fraction;
}
/** The notes and rests of a voice in all its parts, in the order they begin. */
export declare function listScoreTimes(walk: ScoreWalk, voice: string): ScoreTimedEvent[];
/** Whether something begins in such a time. */
export declare const isScoreTimeIn: (onset: Fraction, [from, to]: ScoreClipTime) => boolean;
/** Whether something sounds, or rests, in such a time. */
export declare const isScoreTimeOver: ({ event, onset }: ScoreTimedEvent, [from, to]: ScoreClipTime) => boolean;
/** The clef an event is written in. */
export declare const readScoreClefAt: (walk: ScoreWalk, { index, voice }: ScoreEvent) => string;
/** Where a voice changes its clef in some time, not at its start. */
export declare function listScoreClefsIn(walk: ScoreWalk, voice: string, time: ScoreClipTime): (ScoreTimedEvent & {
    before: string;
    clef: string;
})[];
/**
 * Read what goes with some notes and rests of one voice. `startOf` says how long
 * after the start of what is copied something of the voice begins; `isPassage`,
 * whether they are more than one note, or are copied with those of other voices.
 */
export declare function readScoreClipFrame(walk: ScoreWalk, events: readonly ScoreEvent[], startOf: (event: ScoreEvent) => Fraction, { isPassage }?: {
    isPassage?: boolean | undefined;
}): ScoreClipFrame;
/** What goes with a note that is written as several, each with a frame of its own. */
export declare function joinScoreClipFrames(frames: readonly ScoreClipFrame[]): ScoreClipFrame;
/** What goes with notes that are written so many times as long. */
export declare function scaleScoreClipFrame(frame: ScoreClipFrame, factor: Fraction): ScoreClipFrame;
