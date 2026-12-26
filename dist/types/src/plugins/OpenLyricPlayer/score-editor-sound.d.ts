import type { ScoreEditorSound } from '../OpenLyric/preview/score-editor-bridge.js';
import type { StrumInstrumentId } from './instruments.js';
import type { OpenLyricPlayer } from './OpenLyricPlayer.js';
/**
 * The page's player, as the score editor hears through it: the score player
 * of an {@link OpenLyricPlayer}, on the instrument the reader plays on.
 *
 * The player is asked for only when something is to sound or to be heard of,
 * so offering this costs a page nothing until an editor opens.
 */
export declare function createScoreEditorSound(getPlayer: () => OpenLyricPlayer, getInstrument: () => StrumInstrumentId): ScoreEditorSound;
