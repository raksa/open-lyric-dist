/**
 * The `Score Notation` field of `ol:Config`: which scores the lyric view
 * shows, and in what order — `- Score Notation: Score 1, Score 2`. A song
 * without the field shows none.
 */
export declare const SCORE_NOTATION_FIELD = "Score Notation";
/** Whether a section name is one of sheet music: `Score`, `Score 2`. */
export declare function isScoreName(partName: string): boolean;
/** The names a value lists, each once. */
export declare function parseScoreNotation(value: string): string[];
/** The scores to show, of the ones a song declares. */
export declare function selectShownScores(declaredScores: readonly string[], value: string): string[];
