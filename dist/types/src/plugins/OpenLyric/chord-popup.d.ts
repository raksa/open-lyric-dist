declare function isChordPopupElement(element: any): boolean;
declare function showChordDiagramPopup(chordKey: any, anchorElement?: null, options?: {}): Promise<void>;
declare function showChordDiagramPopupForElement(element: any): void;
declare function showPreviewPopupForElement(element: any): void;
/**
 * Open it for the element the mouse has come to rest on, if it is still there in
 * a moment. Called for every move of the mouse, with `null` when none of them
 * is under it.
 */
declare function showPreviewPopupOnRest(element: Element | null): void;
declare function scheduleHideChordDiagramPopup(delay?: number): void;
declare function hideChordDiagramPopup(): void;
export { hideChordDiagramPopup, isChordPopupElement, scheduleHideChordDiagramPopup, showChordDiagramPopup, showChordDiagramPopupForElement, showPreviewPopupForElement, showPreviewPopupOnRest, };
