import type { ScoreEditorSession } from './ScoreEditorSession.js';
import type { ScoreEditorCommand } from './score-editor-items.js';
/** Have the voice of a session take a step, or go the last one back. */
export declare function stepScoreVoice(session: ScoreEditorSession, command: Extract<ScoreEditorCommand, {
    type: 'shared-staff';
} | {
    type: 'move-voice';
}>, run: ScoreEditorSession['run']): boolean;
