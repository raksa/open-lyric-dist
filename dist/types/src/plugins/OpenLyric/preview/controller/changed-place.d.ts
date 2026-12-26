interface LineChanges {
    /** The lines of the new text that are new there, counted from 1. */
    added: number[];
    /** The lines in front of which others are gone, with nothing in their place. */
    gaps: number[];
}
/** Which lines of a text are not what they were. */
declare function compareLines(before: string[], after: string[]): LineChanges;
declare function applyPreviewControllerChangedPlaceMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerChangedPlaceMethods, compareLines };
