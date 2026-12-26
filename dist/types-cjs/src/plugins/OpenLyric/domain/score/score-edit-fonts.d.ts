import type { ScoreEdit } from './score-edit.js';
import { type ScoreTextKind } from './score-text-fonts.js';
import type { ScoreWalk } from './score-walk.js';
/**
 * The font each kind of text of a score is set in: `%%titlefont 18 bold`. It
 * holds for every text of that kind. What the text has by itself is not
 * written, so that a score follows the page it is on.
 */
export interface ScoreFont {
    /** Its name; empty for the font of the page the score is on. */
    family: string;
    /** In points: 12 is the size of the text around the score. */
    size: number;
    isBold: boolean;
    isItalic: boolean;
    isUnderlined: boolean;
    isBoxed: boolean;
}
/** The font the music begins with, for one kind of its texts. */
export declare function readScoreFont(walk: ScoreWalk, kind: ScoreTextKind): ScoreFont;
/**
 * Set all texts of one kind in another font; `null` for the one they have by
 * themselves. One line says it then, in front of the music. A size is a whole
 * number of points, within what can be read and has room.
 */
export declare function setScoreFont(walk: ScoreWalk, kind: ScoreTextKind, change: Partial<ScoreFont> | null): ScoreEdit;
