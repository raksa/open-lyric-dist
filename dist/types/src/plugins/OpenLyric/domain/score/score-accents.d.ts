/**
 * Letters with an accent the way older tunes write them, behind a backslash:
 * `caf\'e` reads `café`. The letters themselves can be written just as well.
 */
/**
 * A text of the notation with the letters for the accents in it; any other
 * backslash stays. In a `w:` line `\~` is that sign itself, so that `\~n` is
 * no `ñ` there.
 */
export declare const readScoreAccents: (text: string, isLyrics?: boolean) => string;
