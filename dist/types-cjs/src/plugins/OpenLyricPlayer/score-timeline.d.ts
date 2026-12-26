export interface ScoreNote {
    /** Seconds from the start, at the tune's own tempo — as is every time here. */
    time: number;
    duration: number;
    /** MIDI note; a quarter tone is half a step between two. */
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
    /** And for every one that begins at it, in whichever voice; `offset` first. */
    starting: number[];
}
/** A note or a rest that is written, one of the times it comes up. */
export interface ScorePlace {
    offset: number;
    time: number;
    duration: number;
}
/** From where on the tune goes at one tempo. */
export interface ScorePace {
    time: number;
    /** The same in whole notes from the start, which no tempo changes. */
    wholes: number;
    /** How many seconds a whole note lasts from here on. */
    whole: number;
}
/** A syllable or a word that is sung, as it stands under its note. */
export interface ScoreWord {
    time: number;
    text: string;
}
/**
 * A part of the music that has a name, one of the times it comes up: from a
 * label over the staff, `P:Verse 1`, or a signal that is drawn nowhere,
 * `[r:section Verse 1]`.
 */
export interface ScoreSection {
    name: string;
    time: number;
    /** To the next section, or to the end of the score. */
    duration: number;
    /** What is sung in it: a list for each `w:` line under each voice. */
    words: ScoreWord[][];
}
export interface ScoreTimeline {
    duration: number;
    notes: ScoreNote[];
    chords: ScoreChord[];
    beats: ScoreBeat[];
    steps: ScoreStep[];
    /**
     * Everything written that takes time, in the order it comes up: also a note
     * for the drums, which makes no sound and is no step.
     */
    places: ScorePlace[];
    /** The first one is where the tune begins. */
    paces: ScorePace[];
    /** In the order they come up; none where nothing has a name. */
    sections: ScoreSection[];
}
/** How many seconds into a tune so many whole notes are. */
export declare function toScoreSeconds(paces: readonly ScorePace[], at: number): number;
/** The other way round: how many whole notes into it a second is. */
export declare function toScoreWholes(paces: readonly ScorePace[], at: number): number;
/** When everything in `tune` sounds. Throws if it has no music to play. */
export declare function loadScoreTimeline(tune: string): Promise<ScoreTimeline>;
