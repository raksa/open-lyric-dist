import { type ParsedElement, type ParsedPitch, type ParsedTune } from './score-parsed.js';
/** A note a tie begins or ends at, and what it is struck together with. */
export interface ParsedTieEnd {
    element: ParsedElement;
    note: ParsedPitch;
}
/**
 * A tie, from one note to the next. One end is missing where it leads nowhere,
 * and where it comes from before the endings of a repeat into a later one.
 */
export interface ParsedTie {
    from: ParsedTieEnd | null;
    to: ParsedTieEnd | null;
    isDotted: boolean;
}
/**
 * Pair the ties of a tune by what is heard: each leads to the note on its own
 * line or space, with the same accidental, in the very next chord of its voice.
 * `abcjs` keeps no more than that something is tied: to it, `[C-E] G` leads
 * from the C to the G. `tune` is the text that was parsed.
 */
export declare function pairScoreTies(parsed: ParsedTune, tune?: string): ParsedTie[];
