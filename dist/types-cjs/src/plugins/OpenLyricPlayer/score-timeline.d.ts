export interface ScoreNote {
    /** Seconds from the start, at the tune's own tempo — as is every time here. */
    time: number;
    duration: number;
    /** MIDI note. */
    pitch: number;
    /** Loudness, 0–1. */
    velocity: number;
    /** 0-based voice of the tune. */
    voice: number;
}
/** A chord symbol sounding: where it is written, and on each bar it lasts. */
export interface ScoreChord {
    time: number;
    /** To the next chord, or to its next bar. */
    duration: number;
    /** In ASCII, e.g. `F#m7/C#`. */
    name: string;
}
export interface ScoreBeat {
    time: number;
    /** The first beat of its bar. */
    isAccent: boolean;
}
/** One place the music stops at on the page. */
export interface ScoreStep {
    time: number;
    /** To the next step. */
    duration: number;
    /** Where in the tune's text the note or rest that starts here is written. */
    offset: number;
    /** The same for every note held at this moment; `offset` is one of them. */
    sounding: number[];
}
export interface ScoreTimeline {
    duration: number;
    notes: ScoreNote[];
    chords: ScoreChord[];
    beats: ScoreBeat[];
    steps: ScoreStep[];
}
/** When everything in `tune` sounds. Throws if it has no music to play. */
export declare function loadScoreTimeline(tune: string): Promise<ScoreTimeline>;
