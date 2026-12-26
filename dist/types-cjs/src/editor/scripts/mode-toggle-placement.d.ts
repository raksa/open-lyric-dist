/**
 * What the Simple Editor switch takes of a toolbar, with the space around it.
 * Less than that beside the buttons, and they cover it.
 */
declare const MODE_TOGGLE_ROOM_PX = 130;
/**
 * Whether the Simple Editor switch belongs in the tools menu rather than in the
 * toolbar: on a narrow window, and in a panel made narrow on a wide one. A
 * panel that is hidden has no width to go by.
 */
declare function shouldPutModeToggleInMenu(panel: HTMLElement | null | undefined, maxViewportWidth: number): boolean;
/**
 * Call `sync` whenever the panel is resized or shown, or gets other buttons: a
 * drag of its handle and a panel next to it folding away are no `resize` of the
 * window. Answers how to stop.
 */
declare function watchModeTogglePanel(panel: HTMLElement | null | undefined, sync: () => void): () => void;
export { MODE_TOGGLE_ROOM_PX, shouldPutModeToggleInMenu, watchModeTogglePanel };
