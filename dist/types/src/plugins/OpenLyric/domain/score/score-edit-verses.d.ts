import { type ScoreEdit } from './score-edit.js';
import { type ScoreWalk } from './score-walk.js';
/**
 * Take a verse of a voice away, under every line of music. The verses after it
 * move up. A remark behind its words stays, on a line of its own.
 */
export declare function removeScoreVerse(walk: ScoreWalk, voiceId: string, verse: number): ScoreEdit;
/**
 * Move the words of a verse, of all with `null`, by one note from the note at
 * `at` on, over the ends of the lines: a note on, which leaves that one without
 * a word, or a note back. Back they go to the note itself, where it has no
 * word, or else to the one in front of it; that must have none in any of these
 * verses. What holds a word there gives way.
 */
export declare function moveScoreWords(walk: ScoreWalk, at: number, verse: number | null, step: 1 | -1): ScoreEdit;
