/**
 * Waiting for web fonts: the engraver measures the words it sets, so a face
 * that arrives later would leave them spaced for another one.
 */
/** Whether `text` can be measured in `fontFamily` now. */
export declare function areFontsLoaded(fontFamily: string, text: string): boolean;
/** Load the faces `text` needs. One that fails is drawn in its fallback. */
export declare function loadFonts(fontFamily: string, text: string): Promise<void>;
/**
 * How many faces of `fontFamily` are loaded: it changes when one arrives that
 * the page did not have, or know of, before.
 */
export declare function countLoadedFaces(fontFamily: string): number;
