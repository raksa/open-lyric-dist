import { type SyllablePatterns } from '../../OpenLyric/preview/controller/syllables.js';
/**
 * Typed words with those parted that are of one of the languages. What was
 * parted by hand stays as it is, and so does every other word.
 */
export declare function partScoreWords(typed: string, patterns?: SyllablePatterns): string;
