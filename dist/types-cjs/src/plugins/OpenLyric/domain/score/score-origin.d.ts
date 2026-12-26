/**
 * Where one line of a composed tune comes from: a 0-based line of the score's
 * body, then pairs of a column here and the column it came from, one for
 * every place the two drift apart. Empty for a line the body does not hold.
 *
 * A line that several of the body are joined in has a list: of each piece the
 * column it begins at, with the blank that parts it from the one before, and
 * then the same, its columns counted from there.
 */
export type ScoreLineOrigin = number[] | number[][];
/**
 * Two lines of the tune as one: the second comes behind a blank at `at`. The
 * engraver finds a note where the blank in front of it is, so that is of the
 * second line as well.
 */
export declare function joinScoreOrigins(origin: ScoreLineOrigin, at: number, [line, ...shifts]: number[]): ScoreLineOrigin;
/** A line and a column of the body, both 0-based. */
export interface ScoreOrigin {
    line: number;
    column: number;
}
/**
 * Tells the body line and column that positions in a tune came from; `null`
 * for a position in a line the body does not hold. The tune is read once for
 * all the positions that are asked for.
 */
export declare function createScoreOriginReader(tune: string, origins: readonly ScoreLineOrigin[]): (offset: number) => ScoreOrigin | null;
/** The place in the body that one position in the tune came from. */
export declare const findScoreOrigin: (tune: string, origins: readonly ScoreLineOrigin[], offset: number) => ScoreOrigin | null;
