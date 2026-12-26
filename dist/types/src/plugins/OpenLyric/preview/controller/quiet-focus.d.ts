/**
 * A button that takes no focus: the keyboard of a phone stays up while it is
 * pressed. By `mousedown`, because some WebKit builds send no click after a
 * `pointerdown` that was cancelled.
 */
declare function keepFocusOnPress(button: HTMLElement): void;
declare function applyPreviewControllerQuietFocusMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerQuietFocusMethods, keepFocusOnPress };
