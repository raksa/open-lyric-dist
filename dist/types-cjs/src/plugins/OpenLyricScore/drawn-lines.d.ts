import type { DrawnLine, DrawnStaff, DrawnTextRows } from './drawn-tune.js';
/** What the engraver keeps of a line once it is set: music, or a text. */
type SetPart = 'staffGroup' | 'nonMusic';
type Look<Part extends SetPart> = (set: NonNullable<DrawnLine[Part]>) => void;
/**
 * Look at a line of music as soon as it is set. The engraver sets every line,
 * keeps each in its `staffGroup`, then finds places for all of them, and only
 * then draws: what is changed in between is laid out and drawn like the rest.
 */
export declare const onScoreLineSet: (line: object, look: Look<"staffGroup">) => void;
/** The same for a line of text between those of music. */
export declare const onScoreTextSet: (line: object, look: Look<"nonMusic">) => void;
type StaffLook = (rows: DrawnTextRows) => void;
/**
 * Look at a staff when its notes have their places on the line and its beams
 * are set, and before the engraver asks how high it gets. It says at that
 * moment, once for each voice, how many rows of texts there are, which a look
 * may change.
 */
export declare function onScoreStaffPlaced(staff: DrawnStaff, look: StaffLook): void;
export {};
