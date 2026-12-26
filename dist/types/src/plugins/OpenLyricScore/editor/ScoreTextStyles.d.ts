import type { ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import { type ScoreTextKind } from '../../OpenLyric/domain/score/score-text-fonts.js';
import type { ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
/** Which kind of text a sign on the paper is; `null` for one that is none. */
export declare function findScoreTextKind(walk: ScoreWalk, sign: ScoreSign): ScoreTextKind | null;
export declare class ScoreTextStyles {
    #private;
    readonly element: HTMLElement;
    /** `onUsed` is called after a press that changed the score. */
    constructor(session: ScoreEditorSession, onUsed?: () => void);
    /** The score or the selection changed: show what is so now. */
    sync(): void;
}
