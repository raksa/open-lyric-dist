/**
 * The way the music of a score goes: round its repeats and through its endings,
 * back where a `D.C.` or `D.S.` says so, and then to the _Fine_ or over to the
 * coda. It is one way for all voices, whichever of them has the signs.
 */
import { type ParsedElement, type ParsedTune } from './score-parsed.js';
/** Music played in one go, in whole notes from the start as it is written. */
export type ScoreStretch = readonly [from: number, to: number];
/** Less than anything a note can last, in whole notes. */
export declare const SCORE_HAIR = 0.0001;
/** A name given to the music from a place in the tune's text on. */
export interface ScoreSignal {
    name: string;
    /** Where that is written; it holds from the next note or rest on. */
    offset: number;
}
/** A part that has a name, one of the times the music comes to it. */
export interface PlayedSection {
    name: string;
    /** In whole notes from the start, as the music is played. */
    time: number;
}
export declare const isSoundingElement: ({ el_type, rest }: ParsedElement) => boolean;
/** When each element of a voice begins as it is written, and when it ends. */
export declare function measureVoiceElements(elements: readonly ParsedElement[]): number[];
/**
 * Have the bar lines of every voice know the endings that are written in
 * another one: what is tied, and how loud it goes on, leads into them as well.
 */
export declare function fitScoreEndings({ lines }: ParsedTune): void;
/**
 * The voice whose repeat signs and endings all others go by. They are to be in
 * every voice; one that has fewer goes along.
 */
export declare function findLeadingVoice(voices: readonly (readonly ParsedElement[])[]): number;
/**
 * The parts that have a name, in the order the music comes to them. One is come
 * to again where the music goes back to its beginning; a repeat within it only
 * goes on with it. A signal counts from its note on, a label from its bar, and
 * of the two at one place the signal does.
 */
export declare function listScoreSections(voices: readonly (readonly ParsedElement[])[], stretches: readonly ScoreStretch[], signals: readonly ScoreSignal[]): PlayedSection[];
/**
 * The stretches of a score in the order they are played in. Where an order of
 * its parts is given, `AABA`, and each of them has its label, that is the way,
 * and every part is gone through with its own repeats. Else the signs in the
 * music say it. After a jump, repeats are not gone round again: only the last
 * ending is played.
 */
export declare function listScoreStretches(voices: readonly (readonly ParsedElement[])[], order?: string): ScoreStretch[];
