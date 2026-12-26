import { type ParsedElement } from '../OpenLyric/domain/score/score-parsed.js';
/**
 * How the notes of a score are played: with their grace notes and ornaments,
 * and as long as their signs say. The signs that are not named here are for the
 * eye alone: a fermata, a breath, a slide, what bow or finger to take.
 */
/** A note that sounds, in whole notes from the start; `pitch` is of MIDI. */
export interface SoundingNote {
    time: number;
    duration: number;
    pitch: number;
}
/** A note as loud as it is heard, from 10 to 127. */
export interface PerformedNote extends SoundingNote {
    loudness: number;
}
/**
 * Every note that is heard of a voice, which is written out in the order it is
 * played in. `struck` says which begin at each of its elements, and how long
 * they are held: a note that is tied on is in none of them.
 */
export declare function performScoreVoice(elements: readonly ParsedElement[], struck: readonly (readonly SoundingNote[])[], 
/** From whole notes to seconds, and how many of the first a beat is. */
{ toSeconds, beat }: {
    toSeconds: (time: number) => number;
    beat: number;
}): PerformedNote[];
