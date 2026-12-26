import type { ScoreDefaults } from './score-check.js';
import { type ScoreEndingLine } from './score-endings.js';
import { type ScoreLine, type ScoreToken } from './score-lexer.js';
import { type ScoreRowEvent } from './score-lyrics.js';
import { type Fraction, type ScoreMeter } from './score-time.js';
/**
 * Reads a score into the things an editor points at: every note, rest, group
 * of notes, bar line and field of its music, each with the voice it belongs
 * to, the bar it stands in, when in that bar it begins, how long it sounds and
 * what it sounds as.
 *
 * The checker and the rewriter read the same notation for their own ends; this
 * is the reading an edit is made from. `score-engraver.test.ts` holds it to
 * what the engraver hears.
 */
export type ScoreEventKind = 'note' | 'chord' | 'rest' | 'bar' | 'field';
/**
 * Why the length of an event is not one to change by itself: it is part of a
 * tuplet or of a broken rhythm, its bar holds a second part (`&`) or something
 * that cannot be read, or it rests for whole bars.
 */
export type ScoreEventLock = '' | 'tuplet' | 'broken' | 'bars' | 'problem';
/** One written note: alone, in a group of notes, or among grace notes. */
export interface ScoreEventNote {
    /** Its token in the line. */
    token: number;
    /** 0-based columns in the line; `end` is exclusive. */
    start: number;
    end: number;
    /** The diatonic step: 0 is `C`, 7 is `c`, -7 is `C,`. */
    step: number;
    /** The accidental as written, or empty. */
    accidental: string;
    /** What it sounds as: semitones away from the natural note. */
    alteration: number;
    /**
     * What it would sound as without its accidental: as the key has it, or an
     * accidental before it in the bar.
     */
    implied: number;
    /** Whether a tie leads on from it. */
    isTied: boolean;
    /** The `-` written after it inside a group of notes, or `-1`. */
    tieToken: number;
    /** The signs in front of it inside a group of notes, as written: `!3!`. */
    signs: string;
}
export interface ScoreEvent {
    /** Its place in {@link ScoreWalk.events}. */
    index: number;
    kind: ScoreEventKind;
    /** The voice it belongs to; empty in a score that names none. */
    voice: string;
    /** 0-based line of the score's body. */
    line: number;
    /**
     * Its tokens in that line, with what is written in front of it and belongs
     * to it (a chord symbol, a decoration, grace notes, the start of a slur or of
     * a tuplet) and what follows it (a tie, the end of a slur, a `>`). `-1` for
     * a field with a line of its own.
     */
    firstToken: number;
    lastToken: number;
    /** The note, rest, `[…]`, bar line or field itself. */
    coreFirstToken: number;
    coreLastToken: number;
    /** 0-based columns of the same; every `end` is exclusive. */
    start: number;
    end: number;
    coreStart: number;
    coreEnd: number;
    /** Which bar of its voice it is in, or closes: 0 is the first. */
    bar: number;
    /** Which part of the bar it is in: 0, and one more after each `&`. */
    part: number;
    /** How far into the bar it begins, in whole notes. */
    time: Fraction;
    /** How long it sounds, in whole notes; nothing for a bar line or a field. */
    duration: Fraction;
    /** Its length as written, before a tuplet or a broken rhythm changes it. */
    written: Fraction;
    /** Its length as it is drawn: a broken rhythm changes it, a tuplet does not. */
    drawn: Fraction;
    /** The note length `L:` stood for where it was written. */
    unit: Fraction;
    /** The time signature in force; `null` in a score without one. */
    meter: ScoreMeter | null;
    /** The key signature in force: an alteration per step, `C` first. */
    signature: readonly number[];
    /** Its notes, in the order written: one, or those of a group. */
    notes: ScoreEventNote[];
    /** The grace notes in front of it. Those in front of a bar line are the line's. */
    graces: ScoreEventNote[];
    /** A rest: the letter it is written with (`z`, `x`, `Z`, `X`). */
    rest: string;
    /** The `-` written after it, which ties every note of it on; or `-1`. */
    tieToken: number;
    /** A quarter note that is drawn without a stem: `A0`, as chant is printed. */
    isStemless: boolean;
    lock: ScoreEventLock;
    /**
     * The events of one tuplet, and the two of a broken rhythm, share a number;
     * 0 for any other.
     */
    group: number;
    /** A bar line: as written without its ending, and the ending it opens. */
    symbol: string;
    ending: string;
    /** A thin bar line: whether the ending over the bar in front stops at it. */
    endsEnding: boolean;
    /** A bar line: whether a bar ends at it. */
    isDividing: boolean;
    /** A bar line: whether there is music between it and the one in front. */
    isBehindMusic: boolean;
    /** A bar line: what stands there in the voice that has the endings. */
    lead?: readonly ScoreEndingLine[];
    /** A field: its letter and value. */
    field: {
        name: string;
        value: string;
    } | null;
}
/** One of the parts of a bar that sound at the same time: `A & B`. */
export interface ScoreBarPart {
    /** Its notes and rests, in order. */
    events: number[];
    /** What they add up to. */
    total: Fraction;
}
export interface ScoreBar {
    /**
     * Which bar of its voice: 0 is the first. Counted as in a printed score,
     * where `Z4` is four bars.
     */
    number: number;
    /** How many bars it stands for: four for `Z4`, else one. */
    count: number;
    /** Its notes and rests, in order: those of its first part, then the next. */
    events: number[];
    /** The same by part. There is always a first one. */
    parts: ScoreBarPart[];
    /** The bar line that ends it, once one is written. */
    close: number | null;
    /** The time signature it is written in. */
    meter: ScoreMeter | null;
    /** What its notes and rests add up to (those of its first part). */
    total: Fraction;
    lock: ScoreEventLock;
    /** Whether a line that divides nothing stands inside it: `.|`, `[|]`. */
    isLined?: boolean;
}
export interface ScoreVoice {
    id: string;
    /** Everything of this voice, in order. */
    events: number[];
    /** By number: a bar that stands for several is there once for each of them. */
    bars: ScoreBar[];
}
/** A verse under a line of music, and what its syllables are laid under. */
export interface ScoreLyricLine {
    /** The `w:` line it is written on. */
    line: number;
    /** Those its words go on in, where a `\` joins them to it. */
    more?: number[];
    voice: string;
    /**
     * The notes, rests and bar lines of the line of music above, in order: where
     * a `\` joins that to others, back to the last words among them.
     */
    row: number[];
}
export interface ScoreWalk {
    /** What the song says about its scores, as the walk was given it. */
    defaults: ScoreDefaults;
    lines: ScoreLine[];
    events: ScoreEvent[];
    /** In the order they first appear. */
    voices: ScoreVoice[];
    lyrics: ScoreLyricLine[];
    /** The note length a number stands for at the end. */
    unit: Fraction;
    /**
     * The one the music begins in, where no `L:` above it says so: it goes by
     * the time then, and changes with it.
     */
    impliedUnit: Fraction | null;
    /** The time and the key signature at the end: a voice added there is in them. */
    meter: ScoreMeter | null;
    signature: readonly number[];
}
/** What the notes of a chord sound as, by step: of two on one line, in order. */
export type ScoreNotesByStep = Map<number, readonly number[]>;
export declare function addNoteByStep(notes: ScoreNotesByStep, { step, alteration }: Pick<ScoreEventNote, 'step' | 'alteration'>): void;
/**
 * What a note without an accidental is held on as by a tie: the `nth` of its
 * chord on its line goes on from the `nth` before. Nothing where none leads to it.
 */
export declare function readHeldAlteration(held: ScoreNotesByStep, step: number, nth: number): number | undefined;
/** No score rests longer than this in one sign. */
export declare const MOST_REST_BARS = 999;
/** Read the body of an `ol:Score` fence for an edit. */
export declare function walkScore(bodyLines: readonly string[], defaults?: ScoreDefaults): ScoreWalk;
/**
 * The event written at `column` of `line`: the one that takes the column in,
 * or else the next one on the line. `null` for a line without one.
 */
export declare function findScoreEventAt({ events }: Pick<ScoreWalk, 'events'>, line: number, column: number): ScoreEvent | null;
/** The `w:` lines a verse is written on, in order. */
export declare const listScoreLyricLines: ({ line, more, }: ScoreLyricLine) => number[];
/** What a verse says under a line of music, as one line of words. */
export declare const readScoreLyricLine: ({ lines }: Pick<ScoreWalk, "lines">, lyric: ScoreLyricLine) => string;
/**
 * The last line of the words under a line of music, or that line where it has
 * none: what follows the music in a line of its own comes behind it. A remark,
 * a text or a field may stand between the music and its words.
 */
export declare function findScoreWordsEnd({ lines }: Pick<ScoreWalk, 'lines'>, line: number): number;
/** What the events of a row are to the words laid under them. */
export declare const readScoreRow: ({ events }: Pick<ScoreWalk, "events">, row: readonly number[]) => ScoreRowEvent[];
/** Some events, those of each voice and each part of its bars together. */
export declare function groupScoreParts(events: readonly ScoreEvent[]): ScoreEvent[][];
/** Whether an event takes time: a note, a group of notes or a rest. */
export declare function isTimedScoreEvent({ kind }: Pick<ScoreEvent, 'kind'>): boolean;
/**
 * Whether an event is a change that can be chosen: of the key or the clef, the
 * time, the tempo — or a label. What says which voice a line belongs to, or how
 * long a note is written, is part of how the score is written down.
 */
export declare const isScoreChange: ({ kind, field }: ScoreEvent) => boolean;
/** The voice an event belongs to. */
export declare function getScoreVoice({ voices }: Pick<ScoreWalk, 'voices'>, id: string): ScoreVoice | null;
/**
 * How far into its voice a note or a rest begins, in whole notes. An edit
 * that leaves every bar its length leaves a note this, wherever it is written.
 */
export declare const getScoreOnset: (walk: Pick<ScoreWalk, "voices">, { voice, bar, time }: ScoreEvent) => Fraction;
/**
 * The note or rest of a part of a voice that begins at such a time — or,
 * where none does and `isBegun` is set, the last that has begun by then.
 */
export declare function findScoreEventAtOnset(walk: Pick<ScoreWalk, 'voices' | 'events'>, { voice, part }: Pick<ScoreEvent, 'voice' | 'part'>, onset: Fraction, { isBegun }?: {
    isBegun?: boolean;
}): ScoreEvent | null;
/** A tuplet as it is written. */
export interface ScoreTuplet {
    /** The `(3` in front of its notes. */
    sign: ScoreToken;
    /** Its notes and rests, in order. */
    members: ScoreEvent[];
    /** How long they last together, in whole notes. */
    time: Fraction;
}
/**
 * The tuplet an event is in. `null` for one that is in none, and where the
 * tuplet is not all written in one bar and on one line.
 */
export declare function findScoreTuplet(walk: Pick<ScoreWalk, 'voices' | 'events' | 'lines'>, event: ScoreEvent): ScoreTuplet | null;
