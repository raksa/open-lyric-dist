import { type ScoreClipFrame } from './score-edit-clip-frame.js';
import { type ScoreClipItem } from './score-edit-clipboard.js';
import { type ScoreEdit, type ScoreMeantNotes } from './score-edit.js';
import { type ScoreMark } from './score-edit-marks.js';
import { type ScoreSpanEnds } from './score-spans.js';
import { type Fraction } from './score-time.js';
import { type ScoreEvent, type ScoreWalk } from './score-walk.js';
/**
 * Edits of notes that are in several voices. Most edits take notes one by one
 * and do not mind which voice each of them is in. A slur, a tuplet and what is
 * copied are of one voice: such an edit is made for each voice by itself here,
 * and is one edit to whoever asked for it.
 */
/** The voices of a score as they stand on the paper, top to bottom. */
export declare function listScoreVoicesDown(walk: ScoreWalk): string[];
/**
 * What lies between two events of different voices: the notes and rests that
 * begin from the start of the earlier one to the end of the later one, in the
 * voices of both and in those on the paper between them.
 */
export declare function findScoreBlock(walk: ScoreWalk, one: ScoreEvent, other: ScoreEvent): number[];
/**
 * The first and the last in time of some events, of whatever voices. Of
 * several that begin together the first is the one that stands highest, and
 * of several that end together the last is the one that stands lowest.
 */
export declare function findScoreEnds(walk: ScoreWalk, indexes: readonly number[]): [first: number, last: number] | null;
/** How many voices some events are of. */
export declare const countScoreVoicesOf: (walk: ScoreWalk, targets: readonly number[]) => number;
/**
 * Make an edit that is about the notes of one voice for each voice some of
 * the targets are of — with `isByPart`, for each part of its bars. What cannot
 * be done in one of them is done in the others. `isMade` says whether a voice
 * has what the edit gives: asked for again, it is taken back once all have it.
 */
export declare function editScoreVoices(walk: ScoreWalk, targets: readonly number[], edit: (walk: ScoreWalk, targets: readonly number[]) => ScoreEdit, { isMade, isByPart, }?: {
    isMade?: (walk: ScoreWalk, targets: readonly number[]) => boolean;
    isByPart?: boolean;
}): ScoreEdit;
/**
 * Put a slur over the chosen notes, one in each voice and part of its bars; or
 * take away those they have, as {@link findScoreSpanOf} says. One that begins
 * or ends with them is made as long as they are. One note alone is slurred to
 * the next.
 */
export declare const toggleScoreSlurs: (walk: ScoreWalk, targets: readonly number[]) => ScoreEdit;
/**
 * The same with a hairpin, `!<(!` and `!<)!`, one in each voice; or with a
 * glissando, one in each part.
 */
export declare const toggleScoreSpans: (walk: ScoreWalk, targets: readonly number[], open: ScoreMark, close: ScoreMark) => ScoreEdit;
/**
 * The slurs, ties, hairpins or glissandi the chosen notes have: those that a
 * press of the button takes away, which is shown as pressed then. `null` where
 * a press draws one: where none is there, or one is missing in a voice that
 * can have it. `name` is `slur`, `tie`, or that of a sign in two halves, as
 * {@link readScoreSpanName} reads it: `crescendo`. Of notes struck together,
 * `only` some may be the ones whose ties are meant.
 *
 * One note has the innermost that begins or ends at it, or goes over it.
 * Several have the one with just these ends, or else the slurs among them that
 * leave none of the notes out; of hairpins and glissandi, the one over all of
 * them as well, or those that lie among them. A hairpin that only begins or
 * ends with them is made as long as they are.
 */
export declare function findScoreSpanOf(walk: ScoreWalk, targets: readonly number[], name: string, only?: ScoreMeantNotes): ScoreSpanEnds[] | null;
/** Of what was copied, the notes and rests that follow one another in a voice. */
export interface ScoreClipRow {
    /** Which voice they are of, counted down the paper from the first one. */
    voice: number;
    /** Which part of the bars they are in: 0 is the first. */
    part: number;
    /** How long after the start of what was copied the first of them begins. */
    start: Fraction;
    items: readonly ScoreClipItem[];
    /** With the first row of a voice, what goes with all of its rows. */
    frame?: ScoreClipFrame;
}
/**
 * Copy notes and rests of one voice or of several, with all that is written
 * with them: each part of each voice by itself, with the gaps where something
 * was not chosen, or where a bar has no such part. Of notes struck together,
 * `only` some may be meant: these are copied alone.
 */
export declare function copyScoreBlock(walk: ScoreWalk, targets: readonly number[], only?: ScoreMeantNotes): ScoreClipRow[];
/** What was copied, every note of it so many times as long. */
export declare const scaleScoreBlock: (rows: readonly ScoreClipRow[], factor: Fraction) => ScoreClipRow[];
/**
 * Write what was copied over what stands at `at` and after it — what was
 * copied of the voices below the first one, into those below this one. Notes of
 * one part go into `part`, the part of the event at `at` where none is named.
 * With `isRepeat`, chord symbols, texts, dynamics and words that stand there
 * stay: see {@link writeScoreClip}.
 */
export declare function pasteScoreBlock(walk: ScoreWalk, at: number, rows: readonly ScoreClipRow[], part?: number, { isRepeat }?: {
    isRepeat?: boolean | undefined;
}): ScoreEdit;
/**
 * Write the chosen notes once more, in every voice they are of, after the last
 * of them ends. Chord symbols, texts, dynamics and words that stand there stay.
 */
export declare function repeatScoreBlock(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/**
 * Write what was copied once more, from the voice `voice` down, so long after
 * the start of the score. It is repeated as {@link repeatScoreBlock} says.
 */
export declare const repeatScoreRows: (walk: ScoreWalk, rows: readonly ScoreClipRow[], voice: string, onset: Fraction) => ScoreEdit;
