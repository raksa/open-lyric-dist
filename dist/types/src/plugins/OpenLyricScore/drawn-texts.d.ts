import type { ParsedTune } from '../OpenLyric/domain/score/score-parsed.js';
import type { ScoreTextPoint } from '../OpenLyric/domain/score/score-edit-text-places.js';
import type { DrawnElement, DrawnPart, DrawnTune } from './drawn-tune.js';
/**
 * Whether the letters of a text have signs over or under them. A letter with an
 * accent that is one character is no higher than a capital.
 */
export declare const hasTallLetters: (text: string) => boolean;
/** Keep the chord symbols and texts over and under each staff apart. */
export declare function spreadDrawnTexts({ lines }: DrawnTune): void;
/** The notes and bar lines in a tune that is read. */
export interface ParsedTextPlaces {
    lines: {
        staff?: {
            voices?: DrawnElement[][];
        }[];
    }[];
}
/**
 * Have a text with a place of its own, `"@30,10 text"`, drawn right at its
 * note, and keep where it is to be: the engraver would keep the next notes
 * clear of all the way to it, and have every chord symbol of the line, and
 * every other text, stand over it. A bar line, which has no head to count from,
 * is given that of a rest: without one nothing of the line is drawn.
 */
export declare function holdPlacedTexts({ lines }: ParsedTextPlaces): void;
/**
 * Where a line of a text by a note is drawn, in the numbers that would put it
 * there by itself: `"@x,y text"`.
 */
export declare function readDrawnTextPoint({ minpitch }: DrawnElement, part: DrawnPart | undefined): ScoreTextPoint | undefined;
/**
 * Find room for verses, and for lines of text, in letters with signs over and
 * under them. As close as the engraver sets them, those of one line touch those
 * of the next. It is told so before it lays out the tune, and
 * {@link spreadDrawnRows} puts them where the room for them is.
 *
 * All verses go by the first one that needs it, or they would not be in line.
 */
export declare function openScoreRows({ lines }: ParsedTune): {
    isSungTall: boolean;
};
/** Set such verses and lines as far apart as there is room for them now. */
export declare function spreadDrawnRows(drawing: SVGSVGElement, { isSungTall }: {
    isSungTall: boolean;
}): void;
/** The font of the tempo in a tune that is read. */
export interface ParsedTempoFont {
    formatting: {
        tempofont?: {
            size: number;
        };
    };
}
/**
 * Have a tempo drawn in its usual size, the one that there is room for, and say
 * how much larger it is to be: its note would not grow with its words.
 */
export declare function holdTempoSize({ formatting }: ParsedTempoFont): number;
/**
 * Draw every tempo so much larger. It grows from its lower left corner, and so
 * keeps clear of what is under it.
 */
export declare function scaleDrawnTempos(drawing: SVGSVGElement, scale: number): void;
