/**
 * The index of the score editor, as at the end of a book: what musicians look
 * for — in British and in American words, cut short, or as another program has
 * it — and what of the editor that is. What one button of the palettes is called
 * besides its name stands with it (`SCORE_OTHER_NAMES`); here a word may mean
 * several things, a button of another bar, or the box to write it in.
 *
 * The words are parted by commas, the things by blanks: a button of the palettes
 * by its id, a box by its `data-role`, a whole group as `keys/`, and what stands
 * in the toolbar and the other bars as `@tie` (`ScoreFoundTools.ts`). A `*` is
 * for all that begin like that. A word finds what one more letter `s` makes of
 * it too: `tie` is there, and `ties` is not needed.
 */
export declare const SCORE_INDEX: readonly (readonly [
    words: string,
    things: string
])[];
/**
 * What the index has for a thing, a name each: for the button or the box `id`,
 * and for the `group` it stands in.
 */
export declare function listScoreIndexWords(id: string, group?: string): string[];
