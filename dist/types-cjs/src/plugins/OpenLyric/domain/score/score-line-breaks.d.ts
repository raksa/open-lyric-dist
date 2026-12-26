/**
 * Lines of music on a page that is too narrow for them. One that does not fit
 * is broken into shorter ones, behind a bar; it ends where it is written to end,
 * so that a verse stays the line of its own that it is.
 *
 * `abcjs` can break lines as well. But it joins all of a score first, and then
 * counts the bar signs of every voice by itself: where one has a sign more than
 * the others, for an ending or for a repeat, they are broken at different bars.
 */
import type { ParsedTune } from './score-parsed.js';
type ParsedLine = ParsedTune['lines'][number];
/** The end of a bar at which a line of music can be broken. */
export interface ScoreLineBreak {
    /** Where in the tune the bar line is written, in a voice that has one there. */
    place: number;
    /** When it comes in each voice of the line, in whole notes from its start. */
    times: number[];
}
/**
 * Where a line of music can be broken: at the ends of the bars that all of its
 * voices have. If each has as many as the others, they are taken bar by bar, so
 * that the voices keep together behind a bar that has a wrong length in one.
 */
export declare function listScoreLineBreaks({ staff: staves, }: ParsedLine): ScoreLineBreak[];
/**
 * Break the lines of a tune that is to be drawn: `breaks` says for each line of
 * music where, by the places {@link listScoreLineBreaks} has for it.
 */
export declare function breakScoreLines(tune: ParsedTune, breaks: readonly (readonly number[])[]): void;
/**
 * Behind which bars to break a line whose bars are as wide as `widths` says:
 * into as few lines as they fit in, filled as evenly as they can be. A bar that
 * is too wide has a line for itself. `rooms` is how wide the first line can be,
 * and each of the others.
 */
export declare function chooseScoreLineBreaks(widths: readonly number[], rooms: readonly [first: number, others: number], hasPickup?: boolean): number[];
export {};
