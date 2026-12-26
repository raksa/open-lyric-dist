import type { StrumInstrumentId } from './instruments.js';
import type { LoadedInstrument } from './StrumPlayer.js';
import { type ScoreSection, type ScoreStep } from './score-timeline.js';
/**
 * Plays the sheet music of an `ol:Score`, one tune at a time, on the audio
 * clock: its notes, and its chord symbols strummed softly under them in the
 * instrument's own voicing. It can be paused, moved to any place, slowed down,
 * looped, and given a metronome, all while it plays. The metronome can click
 * by itself as well (`ScoreMetronome.ts`), whether or not there is music.
 *
 * A short timer queues what sounds in the next {@link SCHEDULE_AHEAD_SECONDS},
 * as `StrumPlayer` does. Positions are the timeline's, at the tune's own
 * tempo; `speed` only stretches them on the clock, so a position stays the
 * same place in the music at any speed.
 */
export type ScorePlayerState = 'idle' | 'loading' | 'playing' | 'paused';
export interface ScorePlayRequest {
    /** Names the score in the events. Default `score`. */
    id?: string;
    /** The ABC text of one tune. */
    tune: string;
    /** Default: the one last played on, at first `piano`. */
    instrument?: StrumInstrumentId;
    /** Where to start, in seconds at the tune's own tempo. Default `0`. */
    from?: number;
}
/** A passage of a score, in seconds at the tune's own tempo. */
export interface ScoreRange {
    from: number;
    to: number;
}
export interface ScorePlayerStateEvent {
    state: ScorePlayerState;
    /** The score loading, playing or paused; `null` when idle. */
    scoreId: string | null;
    /** Set when a play failed. */
    error?: unknown;
}
export interface ScorePlayerStepEvent {
    scoreId: string;
    /** The notes now sounding, or where the player waits. */
    step: ScoreStep;
}
/** A metronome of its own, in the tempo and the meter of a tune. */
export interface ScoreMetronomeRequest {
    /** Names the score, as for `play`. Default `score`. */
    id?: string;
    /** The ABC text of one tune. */
    tune: string;
}
/** How scores are played, whichever plays. */
export interface ScorePlayerSettingsEvent {
    speed: number;
    volume: number;
    isLooping: boolean;
    hasMetronome: boolean;
    hasChords: boolean;
}
export interface ScorePlayerEventMap {
    state: ScorePlayerStateEvent;
    step: ScorePlayerStepEvent;
    /** One of them has been set to something else. */
    settings: ScorePlayerSettingsEvent;
}
/** A place in a score that a watcher is told of; it holds until the next. */
export interface ScoreCue {
    /**
     * What it is known by. The one the music is at is not told again while its
     * key stays, whatever becomes of the rest: the tune may be edited meanwhile.
     */
    key: string;
    /** In seconds at the tune's own tempo. */
    time: number;
}
export interface ScoreWatchRequest<Cue extends ScoreCue> {
    /**
     * How long before the music comes to a cue it is told, in seconds on the
     * clock, whatever the speed. Default `0`.
     */
    preSeconds?: number;
    /** The cues of the score that plays, in the order of their times. */
    getCues(scoreId: string): readonly Cue[];
}
export type ScoreWatchEvent<Cue extends ScoreCue> = {
    type: 'will-in';
    cue: Cue;
    /** Until the music is there; `0` where it is already. */
    seconds: number;
} | {
    type: 'will-out';
    cue: Cue;
    seconds: number;
    /** Another place comes, the music has ended, or it was stopped. */
    reason: 'next' | 'end' | 'stop';
};
/** What the player needs of the page's audio. */
export interface ScorePlayerSource {
    /** Called inside the user's gesture, before anything is awaited. */
    unlock(): void;
    loadInstrument(instrument: StrumInstrumentId): Promise<LoadedInstrument>;
    /** The notes of a chord on `instrument`; none for one it cannot play. */
    loadVoicings(instrument: StrumInstrumentId): Promise<(chord: string) => readonly number[]>;
    /** What clicks, for a metronome that needs no instrument loaded. */
    openEngine(): Pick<LoadedInstrument, 'context' | 'engine'>;
    /** 0–1, for all the page's player sounds. */
    setVolume(volume: number): void;
    random(): number;
}
/** What a speed is kept within, and what the slider goes between. */
export declare const MIN_SCORE_SPEED = 0.25;
export declare const MAX_SCORE_SPEED = 3;
export declare class ScorePlayer {
    #private;
    constructor(source: ScorePlayerSource);
    get state(): ScorePlayerState;
    /** The score loading, playing or paused, if any. */
    get scoreId(): string | null;
    /** How long the score lasts at its own tempo; `0` until it has loaded. */
    get duration(): number;
    /**
     * The parts of the score that have a name, each time they come up. Empty
     * until it has loaded.
     */
    get sections(): readonly ScoreSection[];
    /** Where the music is, in seconds at its own tempo. */
    get position(): number;
    /** `1` is the tune's own tempo. Kept within 0.25 and 3. */
    get speed(): number;
    set speed(next: number);
    /**
     * How loud it is, from `0` to `1`, as it is at first. One player sounds all
     * of a page, so that goes for its chords and patterns, too.
     */
    get volume(): number;
    set volume(next: number);
    /** Start over at the end, until stopped. */
    get isLooping(): boolean;
    set isLooping(next: boolean);
    /**
     * What {@link isLooping} goes over, again and again; `null`, as it is at
     * first, for the whole score. One that is set while the music plays holds
     * from the next round.
     */
    get loopRange(): ScoreRange | null;
    set loopRange(next: ScoreRange | null);
    /**
     * Click on every beat of the music. One that clicks without music as well is
     * begun by {@link startMetronome}; `false` ends either.
     */
    get hasMetronome(): boolean;
    set hasMetronome(next: boolean);
    /**
     * The score whose beat a metronome of its own keeps; `null` while there is
     * none, or one that goes with the music only.
     */
    get metronomeId(): string | null;
    /** Strum the chord symbols. On by default. */
    get hasChords(): boolean;
    set hasChords(next: boolean);
    get instrument(): StrumInstrumentId;
    /** A score that is playing goes on, on the new instrument. */
    set instrument(next: StrumInstrumentId);
    /** Subscribes to an event; returns the unsubscribe. */
    on<K extends keyof ScorePlayerEventMap>(type: K, listener: (event: ScorePlayerEventMap[K]) => void): () => void;
    /**
     * Tells `listener` of the places the music comes to, `preSeconds` before it
     * does: `will-out` for the last one, then `will-in` for the next. It goes by
     * where the music is, so a jump, another speed or a loop is told like any
     * other step, and one who begins to watch in the middle is told where it is.
     * Nothing is told while it is paused; as it plays on, the place is told
     * again. Returns the unsubscribe.
     */
    watch<Cue extends ScoreCue>({ preSeconds, getCues }: ScoreWatchRequest<Cue>, listener: (event: ScoreWatchEvent<Cue>) => void): () => void;
    /**
     * Stops what plays and starts this score. Call it straight from the user's
     * gesture, as browsers require. A failure is not thrown: it arrives as a
     * `state` event, `idle` with an `error`.
     */
    play(request: ScorePlayRequest): Promise<void>;
    /**
     * Turns the metronome on by itself: it clicks in the tempo and the meter of
     * this tune from now on, goes with the music while a score plays, and goes on
     * when that is over, until {@link hasMetronome} is set to `false`. Asked for
     * again, it keeps its beat and takes on the tune. From the user's gesture,
     * like `play`. Resolves `false`, and is off, for a tune without any music.
     */
    startMetronome({ id, tune, }: ScoreMetronomeRequest): Promise<boolean>;
    /** Waits, paused, at a place in this score, for `resume` to play from. */
    cue(request: ScorePlayRequest): Promise<void>;
    /** Stops the sound and waits at the note it was on. */
    pause(): void;
    /** Plays on from where it waits; from the user's gesture, like `play`. */
    resume(): Promise<void>;
    /** Moves to a place in the score, playing on or waiting there. */
    seek(seconds: number): void;
    /**
     * Swaps in an edited tune, going on from the same place in the music: its
     * bar and beat, whatever the tempo is now. One that no longer has any music
     * stops.
     */
    update(tune: string): Promise<void>;
    /** Stops, and goes back to the start. */
    stop(): void;
    /** Drops every listener, then stops — silently. */
    destroy(): void;
}
