/**
 * How loud each note of a score is, by where it stands in the score: by the
 * dynamics and the hairpins over it, its beat, and its accent. Music that comes
 * round again is as loud as it was the first time.
 */
import { type ParsedTune } from './score-parsed.js';
/**
 * Say of every note of a tune how loud it is, from 10 to 127, for one that is to
 * be played. A dynamic holds from its note on, for all parts and voices of its
 * staff and for the other staves of its brace; one that has a sign of its own
 * goes by that from there on. The voices have to be kept together before.
 */
export declare function fitScoreLoudness(tune: ParsedTune, text: string): void;
