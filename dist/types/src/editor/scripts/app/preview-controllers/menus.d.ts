/**
 * The preview controller's menus: the popups of the Config card it builds, the
 * menus of the page around the panel, and the document-level listeners that
 * dismiss them.
 *
 * What counts as "a popup of the preview", what a press outside it closes,
 * what Escape closes and where a popup goes when the page scrolls is decided
 * by the popup registry (`preview/controller/edit-popups.ts`) — a feature that
 * adds a popup registers it there (`registerPreviewPopup`) and never edits
 * this file. `closeDeclarePartMenus()` stays what it has always been for its
 * many callers: close everything.
 */
declare function applyPreviewControllerMenuMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerMenuMethods };
