import { type ScoreEdit } from './score-edit.js';
import type { ScoreLine } from './score-lexer.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * The colour a voice is drawn in: `%%voicecolor red` behind the `V:` that names
 * it, or `[I:voicecolor red]` behind one among the notes. The engraver has it
 * hold for the voice whose `V:` stands before it, from there on; in front of
 * every `V:` it does not know whose it is, and draws nothing in it.
 */
/** One place where a voice is given a colour. */
export interface ScoreVoiceColor {
    /** The voice whose `V:` stands before it; empty in front of all of them. */
    voice: string;
    /** What the page calls it: `red`, `#c00000`. */
    color: string;
    line: number;
    /** Its columns, for one among the notes; of a line of its own, all of it. */
    start: number;
    end: number;
}
/** Whether a line of its own gives a voice a colour. */
export declare const isScoreVoiceColorLine: ({ kind, field, text, }: ScoreLine) => boolean;
/** Every place of a score that gives a voice a colour, in order. */
export declare function listScoreVoiceColors(lines: readonly ScoreLine[]): ScoreVoiceColor[];
/** The colour a voice is drawn in; empty for the usual one. */
export declare const readScoreVoiceColor: (walk: ScoreWalk, voice: string) => string;
/** Draw a voice in one colour, all of it; an empty one is the usual colour. */
export declare function setScoreVoiceColor(walk: ScoreWalk, voice: string, color: string): ScoreEdit;
