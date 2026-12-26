import { type ScoreEditorSession } from './ScoreEditorSession.js';
import { type ScoreSignName } from './score-editor-signs.js';
/**
 * The line of status in words: where what is selected is, what it is, and what
 * hangs on it — for whoever cannot see it on the staff, and for whoever wonders
 * what a small sign there is called.
 */
/**
 * One thing the line says: `Chord symbol: Am`. What is said as it is, the name
 * of a note or a length, may stand alone.
 */
export type ScoreStatusPiece = Partial<ScoreSignName>;
/** Where what is selected is, and what it is; where the next note goes. */
export declare function describeScorePlace(session: ScoreEditorSession): ScoreStatusPiece[];
/** What hangs on the one note that is selected: words, signs, curves. */
export declare const describeScoreSigns: (session: ScoreEditorSession) => ScoreStatusPiece[];
/** The note value that is chosen for the next note. */
export declare const describeScoreValue: ({ shownValue: { value, dots }, }: ScoreEditorSession) => ScoreStatusPiece[];
/**
 * What was written last, as it stands there now: `C5`, `Quarter note`,
 * `Bar 1, beat 1`. Nothing where the next note goes over what is selected: that
 * was chosen, and not written.
 */
export declare function describeScoreWritten(session: ScoreEditorSession): ScoreStatusPiece[];
/** What hangs on the note written last, after its name. */
export declare function describeScoreWrittenSigns(session: ScoreEditorSession): ScoreStatusPiece[];
/** Which note of a tuplet the next one is, and at its first, of which. */
export declare function describeScoreNext({ mode, part, walk, cursor, }: ScoreEditorSession): ScoreStatusPiece[];
