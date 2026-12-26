import type { OpenLyricInfo } from '../../editor/components/OpenLyric.js';
import { type ScoreElement } from './score-elements.js';
import type { ScorePlayer, ScorePlayerState } from './ScorePlayer.js';
/**
 * Tells the page around a song which of its elements the sheet music is about
 * to play, so that it can show them in time: slides that go with the music.
 *
 * One belongs to each preview, and speaks of the scores of that one alone,
 * though all previews of a page may play through one player.
 */
export interface OpenLyricWatchElementsOptions {
    /**
     * How long before an element begins it is told, in seconds on the clock,
     * whatever the speed. Default `0`.
     */
    preSeconds?: number;
    /**
     * Tell of each line of a part, where the words under the notes are those of
     * the part; else of the part alone. Default `false`.
     */
    isByLine?: boolean;
}
export type OpenLyricElementEvent = ScoreElement & {
    /**
     * How long until the element begins, in seconds on the clock; `0` where the
     * music is in it already. Of `will-out`, until what comes next begins.
     */
    seconds: number;
} & ({
    type: 'will-in';
} | {
    type: 'will-out';
    /**
     * `next`: another element comes. `end`: the score is over. `stop`: it
     * was stopped, or another score was started.
     */
    reason: 'next' | 'end' | 'stop';
});
export interface OpenLyricScoreStateEvent {
    state: ScorePlayerState;
    /**
     * Whether the score says which elements of the song it plays: by a label,
     * `P:Verse 1`, or a signal, `[r:section Verse 1]`. `false` while it loads for
     * the first time.
     */
    hasElements: boolean;
}
/** The song, as far as it is read here; not every preview shows one. */
export type ScoreSong = Partial<{
    getInfo(): OpenLyricInfo | null;
    getElementMap(options: {
        type: 'text';
        isWithInfo: boolean;
        isWithKeyNote: boolean;
        isShowingCommentText: boolean;
    }): Promise<Record<string, string>>;
}>;
export interface ElementWatch {
    options: Required<OpenLyricWatchElementsOptions>;
    listener: (event: OpenLyricElementEvent) => void;
}
export type StateListener = (event: OpenLyricScoreStateEvent) => void;
export declare class ScoreElementWatcher {
    #private;
    constructor({ uid, song }: {
        uid: string;
        song: ScoreSong;
    });
    /** From the first press on: nothing is followed, or read, before. */
    follow(player: ScorePlayer): void;
    unfollow(): void;
    /** The song may have been edited: its elements are found anew. */
    refresh(): void;
    addWatch(watch: ElementWatch): void;
    removeWatch(watch: ElementWatch): void;
    addStateListener(listener: StateListener): void;
    removeStateListener(listener: StateListener): void;
}
