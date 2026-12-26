/**
 * Fixed text of the editing controls, in the language of the song's labels.
 *
 * On the app pages the markdown panel is markup of the page: the preview
 * component is mounted on it (`adoptContainer`), and only what is inside the
 * panel is gone over afterwards to translate it (`LabelLocalizer`). What a
 * controller builds outside it has to see to that itself, or a Khmer singer
 * reads English. `controller.translatePreviewLabel(template, ...args)` looks
 * one text up in the table of labels: for a message, and wherever the words
 * have to be right at once. A popup on `<body>` is handed to
 * `matchPreviewPopupToPanel(controller, popup)` before it is placed, which goes
 * over what is in it, and `localizePreviewControls` does so for the page around
 * the previews (`syncPageLabels`). What the first one translated the second
 * leaves alone.
 *
 * Everywhere else (a standalone preview, the VS Code webview) the
 * `LabelLocalizer` watches the whole page. It needs the English original, and
 * gets it: there the template comes back filled in and otherwise untouched. So
 * each text is translated exactly once wherever it is shown.
 *
 * The rule for one text:
 *
 * 1. The template itself is in the table (`'{0} deleted'`): its translation,
 *    with each argument that is a fixed label too (`Verse 1`, `Chorus`)
 *    translated in turn.
 * 2. The template has no words of its own (`'{0}'`): just the arguments.
 * 3. The finished text is a fixed label, or a name made from one
 *    (`'Verse 1'` by `'Verse {0}'`): that.
 * 4. Otherwise the English, whole — never a sentence that is half and half.
 *
 * What the author wrote is not in the table, so an argument that holds it
 * comes through as it is.
 */
type PreviewLabelArgument = string | number;
type PreviewLabelTable = Readonly<Record<string, string>>;
type PreviewLabelTranslator = (template: string, args?: readonly PreviewLabelArgument[]) => string;
/** `template` with `{0}`, `{1}` … replaced; one without a value stays as it is. */
declare function fillPreviewLabel(template: string, args?: readonly PreviewLabelArgument[]): string;
/** One table as a function; see the rule at the top of this file. */
declare function createPreviewLabelTranslator(labels: PreviewLabelTable): PreviewLabelTranslator;
/** What `controller.translatePreviewLabel` answers. */
declare function translateControllerLabel(controller: any, template: unknown, args?: readonly PreviewLabelArgument[]): string;
/**
 * The panel's labels as a function, for a name that is then marked as done
 * (`data-ol-no-translate`): it answers in the label language everywhere, also
 * where `translatePreviewLabel` leaves the English for the page to translate.
 */
declare function createPanelLabelTranslator(): (label: string) => string;
/**
 * Put the fixed text of an element that is not in the panel into the label
 * language; what is written into it afterwards is translated by itself. One
 * that `stays` on the page is only gone over again when the labels change.
 * `except` is a child of it that is not its own to translate.
 */
declare function localizePreviewControls(controller: any, element: unknown, { stays, except, }?: {
    stays?: boolean;
    except?: Element | null;
}): void;
/**
 * Set a popup that stands on `<body>` as the panel is: in its font, which has
 * the letters of the song's language, in the label language, and out of reach
 * of the browser's page translation, which turns `Am` into a word. Once it is
 * filled, and before it is measured.
 */
declare function matchPreviewPopupToPanel(controller: any, popup: unknown): void;
export { createPanelLabelTranslator, createPreviewLabelTranslator, fillPreviewLabel, localizePreviewControls, matchPreviewPopupToPanel, translateControllerLabel, };
export type { PreviewLabelArgument, PreviewLabelTable, PreviewLabelTranslator };
