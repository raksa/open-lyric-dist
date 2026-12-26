/**
 * Endings that are named in words, `First time` and `Last time` or _prima
 * volta_: which time each of them is played.
 */
import type { ParsedElement } from './score-parsed.js';
/**
 * Give the endings of a voice that are named in words the numbers of the times
 * they are played. In front of the last `:|` they take turns as they stand, for
 * the times that the numbered ones leave; the one behind it is for the last
 * time. A name over music that is not repeated says nothing of the way.
 */
export declare function numberScoreEndings(elements: readonly ParsedElement[]): ParsedElement[];
