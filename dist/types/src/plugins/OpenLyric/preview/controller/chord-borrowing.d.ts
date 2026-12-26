import { type SyllablePatterns } from './syllables.js';
/** The lines of a section with the chords of another, line by line. */
declare function borrowChords(from: string[], to: string[], syllablePatterns?: SyllablePatterns): string[];
declare function applyPreviewControllerChordBorrowingMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerChordBorrowingMethods, borrowChords };
