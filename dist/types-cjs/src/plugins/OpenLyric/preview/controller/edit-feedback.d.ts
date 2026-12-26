/**
 * What the editable markdown preview says back.
 *
 * One entry, `controller.announcePreviewEdit(template, options)`: every change
 * made in the panel is **spoken** through one of two live regions, and a change
 * worth taking back — or a warning — is also **shown** in the toast, with
 * Undo or an action of its own. Beside it, the note that says the song is not
 * in a file yet.
 *
 * All three live in one element right above the panel's scroller
 * (`refs.preview`), so nothing they show covers a card, and no redraw of the
 * song touches them. The live regions are made when the page binds its events:
 * a region born together with its first message is often not read out.
 *
 * Texts are English templates (`'{0} deleted'`), translated here
 * (`edit-labels.ts`). Nothing else in the panel, its menus or the toast is a
 * live region of its own.
 */
import type { PreviewLabelArgument } from './edit-labels.js';
interface PreviewToastAction {
    /** An English template, like every other text here. */
    label: string;
    /**
     * What the button does. The toast then goes — unless this returns `false`
     * (or a promise of it): "that did not work, leave me here".
     */
    run(): unknown;
}
/** A line of a message: a template of its own, with its arguments. */
interface PreviewMessageLine {
    template: string;
    args?: PreviewLabelArgument[];
}
interface PreviewAnnouncementOptions {
    args?: PreviewLabelArgument[];
    /** What else there is to say, each on a line of its own. */
    also?: PreviewMessageLine[];
    /** Show it too. Implied by `undo` and `action`. */
    toast?: boolean;
    /** Offer Undo. The toast goes at the next change of the document. */
    undo?: boolean;
    /** Offer something else. The toast then stays until it is answered. */
    action?: PreviewToastAction;
    /**
     * A thing to do beside Undo, which is a question: the toast's time only
     * begins when the reader goes on without an answer.
     */
    offer?: PreviewToastAction;
    tone?: 'info' | 'warning';
    /** Stay until closed, with or without an action. */
    sticky?: boolean;
    /** Go at the next change of the document. On with `undo`. */
    untilNextChange?: boolean;
    /**
     * A toast that stays is put back when a later one has gone. Give two toasts
     * the same `id` and the later one takes the place of the first for good.
     */
    id?: string;
}
declare const CLOSE_ICON = "<svg viewBox=\"0 0 16 16\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>";
/** The scroller of the panel, or `null` where the page itself scrolls. */
declare function getPanelScroller(): HTMLElement | null;
/** What scrolls the song: the panel, or the page around it. */
declare function getPreviewScroller(): Element;
declare function applyPreviewControllerEditFeedbackMethods(PreviewControllerClass: any): void;
export { CLOSE_ICON, applyPreviewControllerEditFeedbackMethods, getPanelScroller, getPreviewScroller, };
export type { PreviewAnnouncementOptions, PreviewToastAction };
