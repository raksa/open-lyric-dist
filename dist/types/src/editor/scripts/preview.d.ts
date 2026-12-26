import { createChordedLyricTextLines, createPreviewHelpers, createPreviewLineEntries, createStrummingPatternPreviewContextFromConfigBody, createStrummingPatternPreviewContextFromMarkdown, escapeHtml, getPreviewSourceLocation, normalizeMarkdownRenderableUrls, parseStrummingPatterns, parseStrummingPatternSteps, previewHelpers, renderInlineTextPlainText, renderStrummingPatternGrid, sanitizeHtml } from '../../plugins/OpenLyric/preview/helpers.js';
declare function createPreviewSegments(markdown: any): ({
    type: string;
    raw: string;
    markdown: string;
    startLineNumber: any;
    endLineNumber: any;
    info?: undefined;
    body?: undefined;
} | {
    type: string;
    raw: string;
    info: string;
    body: string;
    startLineNumber: any;
    endLineNumber: any;
    markdown?: undefined;
})[];
/**
 * Where a document is cut into cards. While that stays as it is, a change
 * within one line belongs to the card the line is in; a line that opens or
 * closes a section moves its neighbours too.
 */
declare function describePreviewCards(markdown: string): string;
/**
 * The text a document holds outside its `ol:` sections, block by block
 * (heading, paragraph, list, …) as the preview shows it. `startLine` is the
 * `data-editor-line` of the block's `.ol-preview-markdown-block`. A section
 * that is never closed is not text: it reads as a code block until it is.
 */
declare function listPreviewTextBlocks(markdown: any): {
    type: string;
    startLine: number;
    endLine: number;
}[];
declare function renderMarkdownPreview(markdown: any, options?: {}): any;
declare function renderMarkdownPreviewSegment(segment: any, options?: {}): string;
export { createChordedLyricTextLines, createPreviewHelpers, createPreviewLineEntries, createPreviewSegments, createStrummingPatternPreviewContextFromConfigBody, createStrummingPatternPreviewContextFromMarkdown, describePreviewCards, escapeHtml, getPreviewSourceLocation, listPreviewTextBlocks, normalizeMarkdownRenderableUrls, parseStrummingPatterns, parseStrummingPatternSteps, previewHelpers, renderInlineTextPlainText, renderMarkdownPreview, renderMarkdownPreviewSegment, renderStrummingPatternGrid, sanitizeHtml, };
