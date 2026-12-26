import type { ScorePaper } from './ScorePaper.js';
/**
 * Takes the paper along with the music, from one line of music to the next, for
 * as long as the reader goes along. Whoever scrolls away from it, or selects or
 * writes something elsewhere, is left where they are: until they press Play
 * again, or the music comes to what they look at. While it waits, the music
 * moves the paper nowhere.
 */
type FollowedPaper = Pick<ScorePaper, 'showPlayhead' | 'isPlayheadSeen' | 'playedSystem' | 'revealPlayhead' | 'scrolled'>;
export declare class ScoreFollower {
    #private;
    constructor(paper: FollowedPaper);
    /** Whether it is the music now that the paper goes with. */
    get isFollowing(): boolean;
    /** The reader sends the music somewhere, and wants to see it there. */
    start(): void;
    /** The reader is at something else, and is not taken from it. */
    leave(): void;
    /**
     * The staves will be drawn anew, or are seen through a smaller window now:
     * the music is out of sight then without the reader's doing.
     */
    refresh(): void;
    /** Show what sounds, and which of it begins; `null` when nothing plays. */
    show(sounding: readonly number[] | null, starting?: readonly number[], { isPlaying }?: {
        isPlaying?: boolean | undefined;
    }): void;
}
export {};
