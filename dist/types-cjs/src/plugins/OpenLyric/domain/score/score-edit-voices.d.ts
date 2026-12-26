import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * What a score says of a voice where it names it first: `V:1 name="Soprano"
 * stem=up`, on a line of its own or in front of the music, `[V:1 stem=up]`.
 * The engraver goes by that first one for how the staff is set.
 */
/** The settings of a voice the editor offers, by their name in the notation. */
export type ScoreVoiceSetting = 
/** What stands in front of its first staff, and of every later one. */
'name' | 'subname'
/** Which way every stem points: `up`, `down`; the engraver's choice else. */
 | 'stem'
/** By how many semitones it sounds away from what is written. */
 | 'transpose' | 'stafflines'
/** `on` for small notes. */
 | 'cue';
export interface ScoreVoiceDeclaration {
    line: number;
    /** 0-based columns of what follows the voice's own name in the line. */
    start: number;
    end: number;
    /** The same, as written. */
    settings: string;
}
/** Where a voice is named first; `null` in a score that never names it. */
export declare function findScoreVoiceDeclaration(walk: ScoreWalk, voice: string): ScoreVoiceDeclaration | null;
/** The lines of a score with voices called by other names, wherever they are. */
export declare function renameScoreVoices({ lines }: ScoreWalk, names: ReadonlyMap<string, string>): string[];
/** The voices a score names, in the order it does, with music or without. */
export declare function listNamedScoreVoices({ lines, }: Pick<ScoreWalk, 'lines'>): string[];
/** The first number that no voice is called by so far. */
export declare function findFreeScoreVoiceName(taken: ReadonlySet<string>): string;
/**
 * Write what is said of a voice anew: `change` gets the settings as they are.
 * Music without a name gets one for it, `1` where that is free. `null` for a
 * voice that is not there. A `]` in a name would end the `[V:2 …]` in front of
 * a line of music: the voice gets a line of its own there. Behind the music of
 * another voice it cannot, and the name gets round brackets.
 */
export declare function rewriteScoreVoice(walk: ScoreWalk, voice: string, change: (settings: string) => string): string[] | null;
/** What a score says of a voice; nothing where it says nothing. */
export declare function readScoreVoiceSetting(walk: ScoreWalk, voice: string, setting: ScoreVoiceSetting): string;
/** Say something else of a voice; no value takes the setting away. */
export declare function setScoreVoiceSetting(walk: ScoreWalk, voice: string, setting: ScoreVoiceSetting, value: string): ScoreEdit;
