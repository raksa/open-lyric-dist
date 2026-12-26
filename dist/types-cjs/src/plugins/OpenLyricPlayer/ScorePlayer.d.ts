import type { StrumInstrumentId } from './instruments.js';
import type { LoadedInstrument } from './StrumPlayer.js';
import { type ScoreStep } from './score-timeline.js';
/**
 * Plays the sheet music of an `ol:Score`, one tune at a time, on the audio
 * clock: its notes, and its chord symbols strummed softly under them in the
 * instrument's own voicing. It can be paused, moved to any place, slowed down,
 * looped, and given a metronome, all while it plays.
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
export interface ScorePlayerEventMap {
    state: ScorePlayerStateEvent;
    step: ScorePlayerStepEvent;
}
/** What the player needs of the page's audio. */
export interface ScorePlayerSource {
    /** Called inside the user's gesture, before anything is awaited. */
    unlock(): void;
    loadInstrument(instrument: StrumInstrumentId): Promise<LoadedInstrument>;
    /** The notes of a chord on `instrument`; none for one it cannot play. */
    loadVoicings(instrument: StrumInstrumentId): Promise<(chord: string) => readonly number[]>;
    random(): number;
}
export declare const MIN_SCORE_SPEED = 0.25;
export declare const MAX_SCORE_SPEED = 2;
export declare class ScorePlayer {
    #private;
    constructor(source: ScorePlayerSource);
    get state(): ScorePlayerState;
    /** The score loading, playing or paused, if any. */
    get scoreId(): string | null;
    /** How long the score lasts at its own tempo; `0` until it has loaded. */
    get duration(): number;
    /** Where the music is, in seconds at its own tempo. */
    get position(): number;
    /** `1` is the tune's own tempo. Kept within 0.25 and 2. */
    get speed(): number;
    set speed(next: number);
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
    /** Click on every beat. */
    get hasMetronome(): boolean;
    set hasMetronome(next: boolean);
    /** Strum the chord symbols. On by default. */
    get hasChords(): boolean;
    set hasChords(next: boolean);
    get instrument(): StrumInstrumentId;
    /** A score that is playing goes on, on the new instrument. */
    set instrument(next: StrumInstrumentId);
    /** Subscribes to `state` or `step`; returns the unsubscribe. */
    on<K extends keyof ScorePlayerEventMap>(type: K, listener: (event: ScorePlayerEventMap[K]) => void): () => void;
    /**
     * Stops what plays and starts this score. Call it straight from the user's
     * gesture, as browsers require. A failure is not thrown: it arrives as a
     * `state` event, `idle` with an `error`.
     */
    play(request: ScorePlayRequest): Promise<void>;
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
