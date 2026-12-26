/**
 * The popup registry of the editable markdown preview.
 *
 * Everything that opens over the panel — the Config pickers, the add-section
 * and delete-section dialogs, the chord popover, the shared menu
 * (`edit-menu.ts`), and whatever a feature builds later — is one entry here:
 * what it is, whether it is open, what belongs to it, how to close it, and the
 * control that opened it. Four things then work the same for all of them, and
 * no feature writes them again:
 *
 * - **A press outside** closes it without swallowing the click, and marks the
 *   press (`controller.previewPressDismissedLayer`) so the same tap does not
 *   also start an edit underneath.
 * - **Escape** closes the topmost one only and hands focus back to the control
 *   that opened it, found again if the panel was redrawn in between.
 * - **Scrolling, resizing and the on-screen keyboard** move it with its
 *   opener; it closes only when the reader scrolls the opener out of the
 *   panel's view. A phone that is turned brings the opener back into it.
 * - **A redraw of the panel** closes it, unless it is registered `persist` (or
 *   is making the write itself): then its opener is found again in the new
 *   markup and the popup stays where the reader is working.
 *
 * `menus.ts` (the app shell's menu methods) drives the registry from the
 * document's `pointerdown` / `keydown` and the viewport listeners; this module
 * holds the registry, the engine, the shared geometry and keyboard helpers,
 * and the adapters that put the popups that existed before it on the list.
 *
 * Module functions take the controller as their first argument, so they work
 * on a controller assembled from a single mixin (the unit suites do that).
 */
/** The mixin-assembled `PreviewController`; see `PreviewController.ts`. */
type Controller = any;
/** Why a popup is asked to place itself again. */
type PreviewPopupRepositionReason = 'viewport' | 'render';
interface PreviewPopupRegistration {
    /** Stable name: `'menu'`, `'config-tempo'`, `'chord-picker'`. */
    id: string;
    isOpen(controller: Controller): boolean;
    /** Whether `element` is part of the popup. */
    contains(controller: Controller, element: Element): boolean;
    close(controller: Controller, reason: string): void;
    /** The control that opened it; focus goes back there. */
    opener?(controller: Controller): HTMLElement | null;
    /** Stays open across a redraw of the panel. */
    persist?: boolean;
    /** Place the popup against its opener again. */
    reposition?(controller: Controller, reason?: PreviewPopupRepositionReason): void;
    /**
     * The opener, found again after a redraw replaced it. A persistent popup
     * that keeps its opener in a field needs this to point the field (and
     * `aria-expanded`) at the new control.
     */
    setOpener?(controller: Controller, opener: HTMLElement): void;
    /** `persist`, decided at the moment of the redraw. Wins over `persist`. */
    shouldPersist?(controller: Controller): boolean;
    /**
     * More places a press may land without dismissing the popup — its trigger
     * while it is being re-rendered, a sibling surface. The popup itself and its
     * opener always count.
     */
    ownsPress?(controller: Controller, element: Element): boolean;
    /**
     * `'chrome'`: a menu of the page around the panel (settings, options, the
     * top bar). It closes on a press outside and on Escape like the others, but
     * a redraw or a scroll of the panel is none of its business, and it does not
     * count as "a preview popup is open".
     */
    scope?: 'panel' | 'chrome';
}
interface PreviewPopupInteraction {
    pointerType: string;
    viaKeyboard: boolean;
    at: number;
    /** The last press: when the pointer went down, where, and on what. */
    time: number;
    x: number;
    y: number;
    target: Element | null;
}
type PreviewPopupFocusReturn = 'never' | 'if-inside' | 'if-inside-or-body';
/**
 * Put a popup on the list. A second registration under the same id takes the
 * place of the first — the last one wins, nothing throws.
 *
 * Register from inside your `apply…Methods` function and pass
 * `{ keepOnReset: true }`, so that a unit suite's
 * {@link resetPreviewPopupsForTests} does not drop it. Returns a function that
 * takes this registration off again.
 */
declare function registerPreviewPopup(popup: PreviewPopupRegistration, options?: {
    keepOnReset?: boolean;
}): () => void;
/**
 * For the two modules of this package only: a registration that is part of the
 * preview itself. It never displaces one a feature already made under the same
 * id, and it comes back after a reset.
 */
declare function registerBuiltinPreviewPopup(register: () => void): void;
/**
 * Unit suites: drop every registration not made with `keepOnReset`, and put
 * the built-in ones back where a test replaced them. Call it in `afterEach`.
 */
declare function resetPreviewPopupsForTests(): void;
/**
 * What the last interaction was. `core-a` keeps the record for the whole
 * panel (`getPreviewInteraction`); this is the same thing read off the two
 * document listeners this package already owns, for a controller without it.
 */
declare function getPreviewPopupInteraction(controller: Controller): PreviewPopupInteraction;
/**
 * The iOS rule: a button or menu item is not focused by script right after a
 * touch — it would eat the next tap. A keyboard-made action focuses normally.
 */
declare function shouldSkipPreviewPopupButtonFocus(controller: Controller): boolean;
/** Focus a control of the preview, without scrolling, by the iOS rule. */
declare function focusPreviewPopupControl(controller: Controller, element: Element | null | undefined): boolean;
type PreviewPopupPlacement = 'below-start' | 'below-end' | 'above-start';
interface PreviewPopupPositionOptions {
    /** `'below-start'` unless told otherwise. */
    placement?: PreviewPopupPlacement;
    /**
     * What the reader looks at while the popup is open, such as the line a chord
     * is in. The popup stands above or below all of it, and scrolls rather than
     * cover it. Without it, a popup that the page has room for is shown whole,
     * over its trigger if need be.
     */
    beside?: Element | null;
    /**
     * The box the popup stays inside, left and right — and whose top it does not
     * rise above. Defaults to the preview panel the trigger sits in; `null` for
     * the window alone. A box narrower than the popup is ignored.
     */
    within?: Element | null;
    offsetPx?: number;
    marginPx?: number;
}
/**
 * Place a popup of the preview against the control that opened it.
 *
 * Under the trigger, left edges in line; above it when that side holds more of
 * the popup; inside the window by an 8px margin, and inside the preview panel
 * left and right when the panel is wide enough to hold it — so a picker opened
 * in the middle of three panels stays over the panel it belongs to. A popup
 * taller than the room it has is capped and scrolls. Geometry shared with the
 * chrome's menus (`computeFloatingMenuPlacement`). `data-ol-low` asks the styles
 * of one that is higher than the page for a lower one, if they know any. It
 * stays below the tool row of the panel, unless next to nothing is left there.
 *
 * The popup must be `position: fixed`. It is shown (`hidden = false`) and
 * measured here. Returns whether a position was written.
 */
declare function positionPreviewPopup(popup: Element | null | undefined, trigger: Element | null | undefined, options?: PreviewPopupPositionOptions): boolean;
interface PreviewMenuKeyboardOptions {
    /** The items, in order. Default: every `[role^="menuitem"]` inside. */
    items?(container: HTMLElement): HTMLElement[];
    /**
     * What row an item is on; items next to each other with the same answer
     * share a row. Default: read off the layout, so a grid is a grid.
     */
    rowOf?(item: HTMLElement): unknown;
    /** Tab or Shift+Tab was pressed inside. Never prevented here. */
    onTab?(event: KeyboardEvent): void;
    /** Arrow Up on the first row. Return true when you took the focus. */
    onLeaveStart?(event: KeyboardEvent): boolean;
    /** First-letter type-ahead. On unless `false`. */
    typeAhead?: boolean;
    /** One Tab stop for the whole list. On unless `false`. */
    roving?: boolean;
}
/**
 * The keys of a menu on any container of `menuitem`s: Arrow keys (by row and
 * column where the items sit in a grid), Home, End, first-letter type-ahead,
 * and one Tab stop for the whole list. Enter and Space stay the buttons' own.
 *
 * Does nothing while the event comes from an input, a select, a range or a
 * text area inside the container — those keys are theirs.
 */
declare function attachPreviewMenuKeyboard(container: Element | null | undefined, options?: PreviewMenuKeyboardOptions): {
    detach(): void;
};
/** One row of a menu. `words` say in small what the label leaves open. */
declare function createPreviewMenuRow(label: string, run: () => void, { danger, words }?: {
    danger?: boolean | undefined;
    words?: string | undefined;
}): HTMLButtonElement;
/**
 * The Tab key of a `role="dialog"` popup: it goes round inside the popup
 * instead of walking out into the page behind it.
 */
declare function attachPreviewDialogKeyboard(container: Element | null | undefined): {
    detach(): void;
};
/** The opener as it stands now — found again if a redraw replaced it. */
declare function resolvePreviewPopupOpener(controller: Controller, popup: PreviewPopupRegistration): HTMLElement | null;
declare function isPreviewPopupHeld(controller: Controller, id: string): boolean;
/** Close one popup by id. Returns whether it was open. */
declare function closePreviewPopupById(controller: Controller, id: string, reason: string, focusReturn?: PreviewPopupFocusReturn): boolean;
/**
 * Close the registered popups that are open. `legacy: false` leaves out the
 * ones `closeDeclarePartMenus()` has just closed itself.
 */
declare function closeRegisteredPreviewPopups(controller: Controller, reason: string, options?: {
    except?: readonly string[];
    legacy?: boolean;
    focusReturn?: PreviewPopupFocusReturn;
}): boolean;
declare function hasOpenPreviewPopup(controller: Controller): boolean;
/** Escape: the topmost popup only, focus back on what opened it. */
declare function closeTopPreviewPopup(controller: Controller, reason: string): boolean;
/**
 * Where focus is when everything is about to be closed at once: if it sits in
 * a popup, the control that opened that popup gets it afterwards
 * ({@link restorePreviewPopupFocus}) instead of the page losing it.
 */
declare function capturePreviewPopupFocus(controller: Controller): {
    popup: PreviewPopupRegistration;
    opener: HTMLElement | null;
} | null;
declare function restorePreviewPopupFocus(controller: Controller, captured: ReturnType<typeof capturePreviewPopupFocus>): void;
/**
 * The document's `pointerdown`: close what the press is outside of.
 *
 * Nothing is swallowed — the click still lands. `previewPressDismissedLayer`
 * is true from a press that closed something until the next press, so the
 * dispatcher can leave out what must not start from a dismissing tap.
 */
declare function handlePreviewPopupPointerDown(controller: Controller, event: any): boolean;
/** The document's `keydown`, any key: what the last interaction was. */
declare function notePreviewPopupKeyDown(controller: Controller, event: any): void;
/**
 * Scroll, resize, on-screen keyboard: every open popup of the panel goes back
 * to its opener, and one whose opener has left the panel's view closes —
 * unless the reader is typing in it.
 */
declare function repositionPreviewPopups(controller: Controller): void;
/** The viewport listeners' entry: at most one pass per frame. */
declare function schedulePreviewPopupReposition(controller: Controller, event?: any): void;
/**
 * Before the panel is redrawn: close what does not survive a redraw, and
 * remember the opener of what does.
 */
declare function preparePreviewPopupsForRender(controller: Controller): void;
/**
 * After the redraw: every popup that stayed is pointed at its opener in the
 * new markup — or closed, if the opener is gone — and focus that sat in a
 * popup the redraw closed goes to the control that had opened it.
 */
declare function restorePreviewPopupsAfterRender(controller: Controller): void;
interface LegacyConfigPopup {
    id: string;
    /** Controller field holding the popup element. */
    popupField: string;
    /** Controller field holding the trigger it was opened from. */
    openerField: string;
    triggerSelector: string;
    datasetKeys?: readonly string[];
    persist?: boolean;
}
/** The seven popups `menus.ts` builds, in the order it has always closed them. */
declare const LEGACY_CONFIG_POPUPS: readonly LegacyConfigPopup[];
/** Hide, empty and unplace one of the seven, and forget its trigger. */
declare function closeLegacyConfigPopup(controller: Controller, popup: LegacyConfigPopup): void;
/**
 * Put the popups that existed before the registry on it. Safe to call again;
 * an id a feature has registered itself is left to that feature.
 */
declare function registerLegacyPreviewPopups(): void;
/**
 * A Tab that stays inside, and `aria-modal` — once per dialog element.
 *
 * `aria-modal` follows `hidden`. These elements stay on `<body>` from their
 * first opening on, and one that went on claiming to be modal while it is away
 * would tell whoever asks "is something in front of the panel?" (the history
 * shortcut does) that there always is.
 */
declare function enhancePreviewDialogPopup(popup: unknown): void;
/**
 * Run a `bind…Events` method of a mixin from `bindEvents`, without editing
 * `bindEvents` or the constructor. The methods are
 * idempotent, so an explicit call added there later does no harm.
 */
declare function chainPreviewBindEvents(PreviewControllerClass: any, method: string): void;
declare function applyPreviewControllerEditPopupsMethods(PreviewControllerClass: any): void;
export { LEGACY_CONFIG_POPUPS, applyPreviewControllerEditPopupsMethods, attachPreviewDialogKeyboard, attachPreviewMenuKeyboard, capturePreviewPopupFocus, chainPreviewBindEvents, closeLegacyConfigPopup, closePreviewPopupById, closeRegisteredPreviewPopups, closeTopPreviewPopup, createPreviewMenuRow, enhancePreviewDialogPopup, focusPreviewPopupControl, getPreviewPopupInteraction, handlePreviewPopupPointerDown, hasOpenPreviewPopup, isPreviewPopupHeld, notePreviewPopupKeyDown, positionPreviewPopup, preparePreviewPopupsForRender, registerBuiltinPreviewPopup, registerLegacyPreviewPopups, registerPreviewPopup, repositionPreviewPopups, resetPreviewPopupsForTests, resolvePreviewPopupOpener, restorePreviewPopupFocus, restorePreviewPopupsAfterRender, schedulePreviewPopupReposition, shouldSkipPreviewPopupButtonFocus, };
export type { PreviewMenuKeyboardOptions, PreviewPopupInteraction, PreviewPopupPlacement, PreviewPopupPositionOptions, PreviewPopupRegistration, PreviewPopupRepositionReason, };
