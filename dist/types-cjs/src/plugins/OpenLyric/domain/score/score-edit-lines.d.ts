import type { OpenedScore } from './score-edit-opened.js';
import { type ScoreLine } from './score-lexer.js';
import { type ScoreVoice, type ScoreWalk } from './score-walk.js';
/** Where the music of a line ends: a comment after it, or a `\`, is not music. */
export declare function findScoreMusicEnd({ tokens, text }: ScoreLine): number;
/**
 * A line that says one thing of the score — `T:Dawn % a title to come` — with
 * `said` on it instead. The remark stays, alone where there is nothing to say;
 * without one the line goes.
 */
export declare function rewriteScoreFieldLine({ text, indent }: ScoreLine, said: string): string[];
/** A `V:` line: the music under it is of that voice. */
export declare const isScoreVoiceLine: (line?: ScoreLine) => boolean;
/** The comment a line of music ends with, or nothing. */
export declare const readScoreComment: ({ tokens }: ScoreLine) => string;
/** How far the `[V:…]` reaches that a line of music begins with, where it does. */
export declare function findScoreVoicePrefix(walk: ScoreWalk, line: number): number;
/** Fields of a line of their own, as they are written into a line of music. */
export declare function formatScoreFields(walk: ScoreWalk, lines: readonly number[]): string;
/**
 * The lines from `start` up to `end` that say something of the music after
 * them, such as `K:G`: two lines of music of a voice that are joined over them
 * take them in. Whatever else stands there can stay where it is — the music
 * and the words of other voices, a comment, a line of text. `null` where music
 * of the voice itself stands there, or something that cannot be read.
 *
 * `said` holds the lines another voice took in that are said once for all.
 */
export declare function findScoreFieldsBetween(walk: ScoreWalk, voice: string, start: number, end: number, said?: Set<number>): {
    written: number[];
    all: number[];
} | null;
/** What a `V:` field says without the clef it names: `1 stem=up`. */
export declare function leaveOutScoreClef(value: string): string;
/**
 * What the voice of a line of music is told with its name, in the `V:` in front
 * of the line or the `[V:…]` it begins with, that did not hold in the line
 * `upper` above it: as it is said among the notes, `clef=bass`. `''` for
 * nothing new, and `null` for something that cannot be said there.
 */
export declare function findScoreLineSettings(walk: ScoreWalk, voice: string, upper: number, lower: number): string | null;
/**
 * Whether two readings hold the same notes at the same times, voice by voice,
 * and say the same between their bars — on one line of music, or on two.
 */
export declare function isSameScoreMusic(before: ScoreWalk, after: ScoreWalk): boolean;
/** The lines of music drawn as one with `line`: each but the last ends with a `\`. */
export declare function findJoinedScoreLines({ lines }: ScoreWalk, line: number): number[];
/**
 * On which line of the drawing each event of a voice stands: a `\` makes one
 * of two lines of the text, and a `!` two of one.
 */
export declare function readScoreSystems(walk: ScoreWalk, voice: ScoreVoice): ReadonlyMap<number, number>;
/**
 * Write lines of music that hold several voices — `[V:1] C8 | [V:2] E8 |` —
 * with each of them on a line of its own, which is how they are drawn. `null`
 * where every one of `touched` is a line of one voice already.
 */
export declare function partScoreVoices(walk: ScoreWalk, touched: readonly number[]): OpenedScore | null;
/**
 * Write lines of music the way they are drawn: what a `\` joins to one of
 * `touched` is one line of the text, and what a `!` parts in it are two. What
 * stood between the joined lines comes after them, the words as one line, but
 * for a field, which is written into the music.
 *
 * `null` where they are written so already; `undefined` where they cannot be.
 */
export declare function openScoreLines(walk: ScoreWalk, touched: readonly number[]): OpenedScore | null | undefined;
/**
 * Write the line of music of an event so that a `w:` line under it is laid
 * under that event: not under another voice, or what a `!` parts from it, that
 * comes after it on its line, and behind all that a `\` joins to it.
 *
 * `null` where it is written so already; `undefined` where it cannot be.
 */
export declare function openScoreWordLine(walk: ScoreWalk, at: number): OpenedScore | null | undefined;
