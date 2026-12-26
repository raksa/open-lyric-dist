import type { ScoreProblem } from '../../OpenLyric/domain/score/score-check.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
import type { ScoreStatusPiece } from './score-editor-status.js';
/**
 * Where a problem is, as the line of status says it: its bar, and its voice
 * where there are several. Of the words it says which verse they are, and a
 * line that is no music is there as it is written.
 */
export declare function describeScoreProblemPlace(session: ScoreEditorSession, { lineIndex, start, words }: ScoreProblem): ScoreStatusPiece[];
/** The same in front of a row of the list: `Bar 2, Voice 1`. */
export declare function createScoreProblemPlace(session: ScoreEditorSession, problem: ScoreProblem): HTMLElement;
