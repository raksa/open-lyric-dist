import { type ScoreClipBeat, type ScoreClipClef, type ScoreClipFrame } from './score-edit-clip-frame.js';
import { type ScoreClipItem } from './score-edit-clipboard.js';
import { type ScoreDressKind } from './score-edit-dress.js';
import { type ScoreEditRefused } from './score-edit.js';
import { type Fraction } from './score-time.js';
import { type ScoreBar, type ScoreWalk } from './score-walk.js';
/**
 * The place that copied notes are written at. What the copy does not have goes
 * from it first; what stands between the notes, and the clefs, are written when
 * the notes are there. It looks and sounds like what was copied then.
 */
/** Notes that go into one part of the bars. */
export interface ScoreRoomRow {
    part: number;
    /** How long after the start of what was copied they begin. */
    start: Fraction;
    items: readonly ScoreClipItem[];
}
/** Where what was copied of one voice goes. */
export interface ScoreRoom {
    voice: string;
    /** When the start of what was copied is there, from the start of the voice. */
    onset: Fraction;
    frame: ScoreClipFrame;
    rows: readonly ScoreRoomRow[];
    /** Whether chord symbols, texts and signs that are there stay. */
    isRepeat: boolean;
}
/** What is to be written once the notes are; each `start` is from that of the voice. */
export interface ScoreRoomPlan {
    voice: string;
    beats: readonly ScoreClipBeat[];
    clefs: readonly ScoreClipClef[];
    /** The parts of bars that were cleared, by when the bar begins. */
    cleared: readonly {
        start: Fraction;
        part: number;
    }[];
}
/** The kinds of things a copy has at its notes, or on the beats between them. */
export declare const listScoreRoomKinds: ({ rows, frame, }: Pick<ScoreRoom, "rows" | "frame">) => Set<ScoreDressKind>;
/** The bar of a voice that some time is in, and how far into it that is. */
export declare function findScoreBarAt(walk: ScoreWalk, voice: string, onset: Fraction): {
    bar: ScoreBar;
    time: Fraction;
} | null;
/**
 * Make room for what was copied of a voice. If the copy has all that sounded
 * there, whatever else sounds goes, and so do the changes of the clef. What
 * stands on a beat inside a note gives way to what the copy has of its kind.
 * `rows` is what is written then, and {@link closeScoreRoom} does the rest.
 */
export declare function openScoreRoom(walk: ScoreWalk, room: ScoreRoom): {
    walk: ScoreWalk;
    rows: readonly ScoreRoomRow[];
    plan: ScoreRoomPlan;
};
/**
 * Write what stands on a beat, such a time after the start of a voice: at what
 * begins there, or at a rest nobody sees, which is put there for it. Where the
 * voice ends before that, bars are added.
 */
export declare function writeScoreBeat(walk: ScoreWalk, voice: string, { start, rest }: ScoreClipBeat): ScoreWalk | ScoreEditRefused;
/** Write what goes with the notes of a copy, which are there now. */
export declare function closeScoreRoom(walk: ScoreWalk, { voice, beats, clefs, cleared }: ScoreRoomPlan): ScoreWalk | ScoreEditRefused;
