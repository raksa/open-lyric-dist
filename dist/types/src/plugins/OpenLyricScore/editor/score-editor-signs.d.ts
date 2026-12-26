import type { ScoreHeading } from '../../OpenLyric/domain/score/score-edit-fields.js';
import { type ScoreTextPlace } from '../../OpenLyric/domain/score/score-edit-marks.js';
import { type ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import { type ScoreEvent, type ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
/** What stands over the score, in its order, and what each is called. */
export declare const SCORE_HEADING_NAMES: readonly (readonly [ScoreHeading, string])[];
/** What is printed under the music. */
export declare const SCORE_ENDNOTE_NAMES: readonly (readonly [ScoreHeading, string])[];
/** What the texts at a note are called, by the side they stand on. */
export declare const SCORE_TEXT_PLACES: readonly (readonly [ScoreTextPlace, string])[];
/** Signs that run over several notes, by name. */
export declare const SCORE_SPAN_NAMES: Readonly<Record<string, string>>;
/** Every name here, for whoever has them in another language. */
export declare const listScoreSignNames: () => string[];
/** What something on a score is called, and what it says. */
export interface ScoreSignName {
    /** The editor's own words, which are said in the language of the page. */
    text: string;
    /** What is said as it is written: a word of the song, a time. */
    value?: string;
    /** What it is, where the editor has words for that, too: `Bass clef`. */
    says?: readonly string[];
}
/** What a sign is called, and what it says, where it says anything. */
export declare function nameScoreSign(walk: ScoreWalk, sign: ScoreSign): ScoreSignName;
/** What a bar line is called, as the button for one like it is. */
export declare function nameScoreBarLine({ symbol, isDividing, }: Pick<ScoreEvent, 'symbol' | 'isDividing'>): string;
/** Where in the palettes something is changed. */
export interface ScoreSignGroup {
    palette: string;
    /** The box to type in, where there is one, by its `data-role`. */
    role?: string;
}
/**
 * The group of the palettes something on the score is changed in, and the box
 * in it; `null` for what the toolbar changes: a tie, a slur, a tuplet.
 */
export declare function findScoreSignGroup(walk: ScoreWalk, sign: ScoreSign): ScoreSignGroup | null;
