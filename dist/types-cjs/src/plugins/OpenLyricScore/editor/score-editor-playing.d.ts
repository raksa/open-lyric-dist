import { type ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
/**
 * What is selected in the score editor, as its player takes it: where Play
 * begins, what Loop goes over, and whether someone is at something else than a
 * while ago.
 */
type Selected<Name extends keyof ScoreEditorSession> = Pick<ScoreEditorSession, 'walk' | 'sign' | Name>;
/**
 * The note or rest that Play begins at: the first of what is selected. What
 * takes no time itself stands for the music behind it, a bar line for the bar
 * and a new key for its first note; behind the last bar line there is none, and
 * it stands for its own bar. `null` is the beginning of the score, for nothing
 * selected or what is at no place of the music, as a title.
 */
export declare function findScorePlayStart({ walk, sign, start, }: Selected<'start'>): number | null;
/**
 * The notes and rests that Loop goes over, from the first of them to the end of
 * the last: those selected, where that is more than one. None stand for the
 * whole score.
 */
export declare function findScorePassage({ walk, sign, selection, }: Selected<'selection'>): readonly number[];
/** Whether there are chord symbols over the music, to be strummed or not. */
export declare const hasScoreChordSymbols: ({ lines }: ScoreWalk) => boolean;
/** Why a score that was to play did not sound. */
export declare function explainScoreSilence(walk: ScoreWalk): string;
/** What someone did since they were last looked at. */
export interface ScoreEditorDoing {
    /**
     * Something else is selected. What was written may have moved or changed a
     * note: it is still the same one, and so is that of a word at it, though the
     * word is not selected any more.
     */
    isElsewhere: boolean;
    /** The music was changed, and not only what stands over all of it. */
    isWritten: boolean;
}
/** Tells, each time it is asked, what someone did since the last time. */
export declare function watchScoreEditing(session: Selected<'start' | 'end' | 'focus' | 'note' | 'grace' | 'follow'>): () => ScoreEditorDoing;
export {};
