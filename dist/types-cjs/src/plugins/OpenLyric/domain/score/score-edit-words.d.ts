import type { ScoreProblem } from './score-check.js';
import { type ScoreEdit } from './score-edit.js';
import { type ScoreSyllableText } from './score-edit-lyrics.js';
import { type ScoreLyricLine, type ScoreWalk } from './score-walk.js';
/**
 * What is typed at a word: `_` holds it for a note more, `-` parts it, and `~`
 * keeps the next one on its note.
 */
export type ScoreWordSign = '_' | '-' | '~';
/** Where a word stands in the text of a verse. */
export interface ScoreWordPlace {
    /** 0-based: which line of the text, and which columns of it. */
    line: number;
    start: number;
    end: number;
}
/** A line of music, and what is sung to it. */
export interface ScoreSungLine {
    /** Its notes, rests and bar lines: what words are laid under. */
    row: number[];
    /** The last line of the notation it is written on. */
    line: number;
    /** The `w:` lines under it, the first verse first. */
    verses: ScoreLyricLine[];
}
/**
 * The lines of music of a voice that have a note to sing, in the score with
 * each verse on one `w:` line. Its events have the numbers they have in `walk`.
 */
export declare function readScoreSungLines(walk: ScoreWalk, voiceId: string): {
    walk: ScoreWalk;
    lines: ScoreSungLine[];
};
/** The most verses that are written under a line of music of a voice. */
export declare function countScoreWordVerses(walk: ScoreWalk, voiceId: string): number;
/** The voice whose words are meant: this one, or the first that has any. */
export declare const findScoreWordVoice: (walk: ScoreWalk, voiceId: string) => string;
/** What a verse says, a line of text for each line of music with notes. */
export declare function readScoreWords(walk: ScoreWalk, voiceId: string, verse: number): string[];
/**
 * Where in the text of a verse the word under a note stands; `null` for none,
 * and for the held end of a tied note, which the text says nothing of.
 */
export declare function findScoreWord(walk: ScoreWalk, at: number, verse: number): ScoreWordPlace | null;
/** The note over the word at a place in the text of a verse; `null` for none. */
export declare function findScoreWordNote(walk: ScoreWalk, voiceId: string, verse: number, { line, column }: {
    line: number;
    column: number;
}): number | null;
/**
 * Where in the text of a verse the words stand that a problem of the checker is
 * about, and a note of the line of music over them; `null` where they are not in
 * it, for want of music above them.
 */
export declare function findScoreProblemWords(walk: ScoreWalk, { lineIndex, words }: ScoreProblem): (ScoreWordPlace & {
    at: number;
}) | null;
/**
 * Write a verse under the lines of music of a voice: for each of them its words
 * as they stand behind a `w:`, or `null` where it stays as it is.
 */
export declare function writeScoreWordLines(walk: ScoreWalk, voiceId: string, verse: number, meant: readonly (string | null)[]): ScoreEdit;
/**
 * Write the words of a verse, a line of text for each line of music of the
 * voice. A line that says what it said before stays as it is written.
 */
export declare function setScoreWords(walk: ScoreWalk, voiceId: string, verse: number, text: string): ScoreEdit;
/**
 * Put a sign to the word that is sung on a note, as it is typed in the text of
 * the verse: the words behind it make room, or close up. A `-` parts the word
 * behind its first `letters`, or leads on from the end of it.
 */
export declare function signScoreWord(walk: ScoreWalk, at: number, verse: number, sign: ScoreWordSign, letters?: number): ScoreEdit;
/**
 * Hold the word in front of a note over it, where it has one of its own: that
 * goes on to the next note, with the words behind it.
 */
export declare function insertScoreHold(walk: ScoreWalk, at: number, verse: number): ScoreEdit;
/**
 * The syllables of words that are typed, or pasted, at a note: `Si-lent night`
 * is three. As in the words of a verse, a `_` holds the one before for a note
 * more, a `*` leaves a note without words, and `~` is a blank inside one.
 * `before` and `after` are what stands around them already, as it reads: part
 * of the first and of the last of them.
 */
export declare function readTypedSyllables(typed: string, { before, after }?: {
    before?: string;
    after?: string;
}): ScoreSyllableText[];
/** Whether a note is left to the word before it: a tie holds it on there. */
export declare function isScoreNotePassed(walk: ScoreWalk, at: number, verse: number): boolean;
/**
 * Which of `notes` syllables go to that are typed from the first of them on, one
 * to each. A word passes the held end of a tied note, but for one that says
 * something, or where the writing begins; a `_` or a `*` goes to whatever note
 * is next. Of syllables that no note is left for there is none here.
 */
export declare function seatScoreSyllables(walk: ScoreWalk, notes: readonly number[], verse: number, syllables: readonly ScoreSyllableText[]): number[];
/**
 * Write syllables under `notes`, which are notes of one voice, in the verse
 * asked for, as {@link seatScoreSyllables} lays them. Each is held over the
 * held ends of its note. The last note that got one is selected.
 */
export declare function setScoreSyllables(walk: ScoreWalk, notes: readonly number[], verse: number, syllables: readonly ScoreSyllableText[]): ScoreEdit;
