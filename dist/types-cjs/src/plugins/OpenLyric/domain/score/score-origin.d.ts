/**
 * Where one line of a composed tune comes from: a 0-based line of the score's
 * body, then pairs of a column here and the column it came from, one for
 * every place the two drift apart. Empty for a line the body does not hold.
 */
export type ScoreLineOrigin = number[];
/**
 * The body line and column a position in the tune came from, both 0-based;
 * `null` for a position in a line the body does not hold.
 */
export declare function findScoreOrigin(tune: string, origins: readonly ScoreLineOrigin[], offset: number): {
    line: number;
    column: number;
} | null;
