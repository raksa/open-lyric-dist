/**
 * The offset in `text` of the letter that was clicked; its end when the click
 * was not on one. The letters on the page are those of the text with the marks
 * left out, so they are found in it one after the other.
 */
declare function locateTextOffset(block: HTMLElement, text: string, clientX: number, clientY: number): number;
declare function applyPreviewControllerTextEditingMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerTextEditingMethods, locateTextOffset };
