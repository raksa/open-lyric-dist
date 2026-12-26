/**
 * Where each note and rest of a voice stands in its bar, for who counts the
 * beats. A bar that is short at its front, as a pickup, is counted from its end.
 */
import { type ParsedElement } from './score-parsed.js';
/** Where a note or rest stands in its bar, in whole notes. */
export interface ParsedBarPlace {
    /** From where the bar would begin, if all of it was there. */
    position: number;
    /** How long it lasts: more than its bar, for a rest of several. */
    length: number;
    bar: number;
    /** What the time counts: its lower number. */
    beat: number;
}
/**
 * Where each note and rest of a voice stands in its bar, by its index; nothing
 * for what takes no time. The times of the voice are among its elements.
 */
export declare function listScoreBarPlaces(elements: readonly ParsedElement[]): (ParsedBarPlace | undefined)[];
