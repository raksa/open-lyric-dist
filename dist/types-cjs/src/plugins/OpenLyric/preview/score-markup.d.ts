import { type ScoreDisplay } from '../domain/score/score-compose.js';
/**
 * What both previews put in the place of an `ol:Score` body: the notation as
 * text, carrying as data the tune the score plugin draws in its stead. A page
 * without that plugin — and any page while it loads — shows the text.
 */
/** Marks the block, and the data the plugin reads from it. */
declare const SCORE_SELECTOR = "[data-ol-score]";
type PreviewLineEntry = {
    text: string;
    lineNumber: number | null;
    column: number;
    isComment?: boolean;
};
type ScoreSourceLocation = {
    startLineNumber?: number;
    bodyLineNumber?: number;
    bodyColumn?: number;
} | null;
/** The part of the fences' preview helpers a score needs. */
type ScoreMarkupHelpers = {
    createPreviewLineEntries: (body: string, sourceLocation: ScoreSourceLocation) => PreviewLineEntry[];
    escapeHtml: (value: unknown) => string;
    getEditorDataAttributes: (lineNumber: number | null | undefined, column?: number) => string;
    renderEmptyBody: () => string;
};
declare function renderScoreHtml(body: string, sourceLocation: ScoreSourceLocation, display: ScoreDisplay | undefined, helpers: ScoreMarkupHelpers): string;
export { SCORE_SELECTOR, renderScoreHtml };
