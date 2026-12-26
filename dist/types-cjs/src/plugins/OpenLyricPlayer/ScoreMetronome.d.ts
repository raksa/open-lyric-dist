import { type ScoreTimeline } from './score-timeline.js';
import type { StrumSoundEngine } from './StrumSoundEngine.js';
/**
 * A metronome that clicks by itself, bar after bar, on the audio clock: while
 * no music plays that would give the beat. It wakes once for each click rather
 * than all the time, so one left on costs next to nothing.
 */
/** A bar as a metronome counts it. */
export interface ScorePulse {
    /** From one beat to the next, in seconds at the tune's own tempo. */
    seconds: number;
    /** How many beats a bar has; the first is accented. */
    count: number;
}
/** The beat to begin with, where music has just left off. */
export interface ScoreBeatAhead {
    /** When it comes, on the audio clock. */
    at: number;
    /** How many beats it is before the next first beat of a bar; `0` is one. */
    untilAccent: number;
}
export interface ScoreMetronomeOutput {
    context: {
        readonly currentTime: number;
    };
    engine: Pick<StrumSoundEngine, 'click'>;
}
/**
 * The bar at `position`, or the first whole one: a bar the tune begins or ends
 * in the middle of says too little. A tune in no meter is counted in quarters.
 */
export declare function findScorePulse({ beats, duration, paces }: ScoreTimeline, position: number): ScorePulse;
export declare class ScoreMetronome {
    #private;
    constructor(open: () => ScoreMetronomeOutput);
    get isClicking(): boolean;
    set speed(next: number);
    /** Begin, with `ahead` if music leaves off; one that clicks keeps its beat. */
    start(pulse: ScorePulse, speed: number, ahead?: ScoreBeatAhead | null): void;
    stop(): void;
}
