declare const ADD_HERE_ACTION = "open-add-here-menu";
/** What a song most likely gets next: another verse, a chorus, a bridge. */
declare function listNextParts(markdown: string, { isAnywhere }?: {
    isAnywhere?: boolean | undefined;
}): string[];
declare function applyPreviewControllerAddingHereMethods(PreviewControllerClass: any): void;
export { ADD_HERE_ACTION, applyPreviewControllerAddingHereMethods, listNextParts, };
