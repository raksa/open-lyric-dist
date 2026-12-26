import type { ScoreEdit } from './score-edit.js';
import { type ScoreLine } from './score-lexer.js';
import type { ScoreWalk } from './score-walk.js';
export interface ScoreDirective {
    line: number;
    /** How the line begins, up to the end of the name. */
    start: string;
    value: string;
}
/** What a `%%` line prints, `%%text Refrain % softly`: the remark is not. */
export declare const readScorePrinted: (text: string) => string;
export declare const listScoreLineTexts: (walk: ScoreWalk) => string[];
/** The first line of the music, or of what belongs to it: its key, its voices. */
export declare function findScoreMusicStart(walk: ScoreWalk): number;
/**
 * Where the header of a score ends: at its key. One that names none has the
 * song's, in front of its voices, its parts and its music.
 */
export declare function findScoreHeaderEnd(walk: ScoreWalk): number;
/** The lines that set one thing, by any of the names there are for it. */
export declare function findScoreDirectives(walk: ScoreWalk, names: readonly string[]): ScoreDirective[];
/** Between which lines one has to stand to say what it is to say. */
export interface ScoreDirectiveBounds {
    /** The first line it may be. */
    from?: number;
    /** The line it has to stand in front of. */
    end?: number;
}
/**
 * Have one line set a thing, where the first that does stands: any other of
 * the lines `found` goes. `null` takes all of them away. A remark on one of
 * them stays where it is.
 */
export declare function writeScoreDirective(walk: ScoreWalk, found: readonly ScoreDirective[], name: string, value: string | null, { from, end }?: ScoreDirectiveBounds): ScoreEdit;
/** How a line that prints something is read and written, `T:` or `%%text`. */
export interface ScorePrintedForm {
    read(line: ScoreLine): string;
    write(text: string): string;
}
/**
 * Lines that print something, with other texts to print, a line each. One that
 * reads as it did is the line there was, a remark on it too, and a remark stays
 * where its line goes.
 */
export declare function rewriteScorePrinted(lines: readonly ScoreLine[], said: readonly string[], { read, write }: ScorePrintedForm): string[];
