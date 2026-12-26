import { hasChordProgressionText } from '../../../editor/scripts/shared.js';
import { createPreviewTargetId } from '../domain/fence-locations.js';
declare const OPEN_LYRIC_PATTERN_TARGET_ID_PREFIX = "ol-song-view-pattern";
declare function escapeHtml(input: any): string;
declare function sanitizeHtml(html: any): string;
declare function normalizeMarkdownRenderableUrls(value: any): string;
declare function getEditorDataAttributes(lineNumber: any, column?: number): string;
declare function getFenceHeaderEditorDataAttributes(startLineNumber: any): string;
/**
 * Split a fence body into the entries every preview renders from.
 *
 * Comment lines (`// …`) are authoring notes, so they are dropped by default —
 * that is what both previews have always shown. `includeComments` keeps them
 * instead, flagged `isComment` so the renderer can style them and every
 * consumer that counts or exports lines can filter them back out.
 */
declare function createPreviewLineEntries(body: any, sourceLocation?: null, allowZwspSeparators?: boolean, includeComments?: boolean): {
    isComment?: boolean | undefined;
    text: string;
    lineNumber: any;
    column: number;
}[];
declare function getPreviewSourceLocation(body: any, startLineNumber: any): {
    startLineNumber: any;
    bodyLineNumber: any;
    bodyColumn: number;
};
declare function renderStructureValue(values: any): any;
/**
 * The text a preview prints for one of its fixed labels — an `ol:Config` field
 * name, `Untitled Song`. `labels` is the render option a language plugin's
 * `language.labels` arrives as, keyed by the English label; a label it does
 * not translate stays as it is.
 */
declare function translatePreviewLabel(labels: any, label: any): string;
declare function createStrummingPatternPreviewContextFromConfigBody(configBody: any, options?: {}): {
    allowZwspSeparators: boolean;
    keyText: string;
    patterns: any[];
    patternsByIndex: Map<any, any>;
    tempoText: string;
    timeSignatureText: string;
} | null;
declare function createStrummingPatternPreviewContextFromMarkdown(markdown: any, options?: {}): {
    allowZwspSeparators: boolean;
    keyText: string;
    patterns: any[];
    patternsByIndex: Map<any, any>;
    tempoText: string;
    timeSignatureText: string;
} | null;
declare function renderInlineTextPlainText(value: any): string;
declare function isChordOnlyLineText(value: any): boolean;
/**
 * Is this line pure chord notation — bars, chord symbols, repeat suffixes and
 * `{p:}`/`{c:}` cues, with no lyric left over?
 *
 * `hasChordProgressionText` is the cheaper cousin but only says yes when a bar
 * is present, and `isChordOnlyLineText` deliberately counts a cue directive as
 * content. A mixed section (`Intro`, `Outro`) needs the strict reading to pick
 * a rendering: a bar-less `C Am F G` and a bare `{c: Piano}` are both notation
 * and must transpose, simplify and lay out as such, while `Still You are near`
 * must not.
 */
declare function isProgressionLineText(value: any): boolean;
declare function createChordedLyricTextLines(value: any, viewOptions?: {}): string[];
declare function renderEmptyFenceBody(): string;
declare function parseStrummingPatterns(lines: any, options?: {}): any[];
declare function parseStrummingPatternSteps(patternText: any, options?: {}): {
    index: number;
    direction: string | null;
    breakBefore: boolean;
    sourceOffset: number;
}[];
/** A bar of rests: a new pattern, still to be tapped in. */
declare function createBlankStrummingPattern(timeSignatureText: unknown): string;
/** How many beats a pattern lasts in this time, a short last one included. */
declare function countStrummingPatternBeats(patternText: string, timeSignatureText: unknown, options?: {}): number;
/**
 * The pattern with one more beat of rests at its end (`change` 1) or without
 * its last beat (-1); `null` when that would leave nothing.
 *
 * A short last beat is filled up first. A new one is set apart as the others
 * are: what stands between two beats comes back bar by bar, so `d-u- | d-u-`
 * goes on with a bar line and `d-u-d-u- | d-u-` without one.
 */
declare function resizeStrummingPattern(patternText: string, change: number, timeSignatureText: unknown, options?: {}): string | null;
declare function renderStrummingPatternGrid(patternText: any, timeSignatureText: any, options?: {}): string;
/**
 * Whether the reader can see `element`. A browser may give what is in a closed
 * `<details>` a place on the page as if it were open.
 */
declare function isElementShown(element: Element): boolean;
/** What makes a score's `<details>` keep the state the reader left it in. */
declare function getScoreDisclosureAttributes(partName: string): string;
/** Fold every score, for a song that takes the place of the one on show. */
declare function forgetOpenScores(): void;
declare function renderStrummingPatternCards(patternLines: any, timeSignatureText: any, options?: {}): string;
declare function createPreviewHelpers(viewOptions?: {}): {
    createStrummingPatternPreviewContextFromConfigBody(configBody: any, options?: {}): {
        allowZwspSeparators: boolean;
        keyText: string;
        patterns: any[];
        patternsByIndex: Map<any, any>;
        tempoText: string;
        timeSignatureText: string;
    } | null;
    createPreviewTargetId: typeof createPreviewTargetId;
    createPreviewLineEntries(body: any, sourceLocation: any, allowZwspSeparators?: boolean): {
        isComment?: boolean | undefined;
        text: string;
        lineNumber: any;
        column: number;
    }[];
    escapeHtml: typeof escapeHtml;
    getEditorDataAttributes: typeof getEditorDataAttributes;
    getFenceHeaderEditorDataAttributes: typeof getFenceHeaderEditorDataAttributes;
    hasChordProgressionText: typeof hasChordProgressionText;
    renderChordProgressionLineCollection(lines: any): string;
    renderConfigStrummingPatternValue(patternLines: any, timeSignatureText: any, options: any): string;
    renderInlineText(value: any): string;
    renderEmptyBody: typeof renderEmptyFenceBody;
    renderLineCollection(lines: any, options?: {}): string;
    renderLyricLineCollection(lines: any): string;
    renderScore(body: string, sourceLocation: any): string;
    renderMixedLineCollection(lines: any): string;
    renderStrummingPatternCards: typeof renderStrummingPatternCards;
    renderStructureValue: typeof renderStructureValue;
    translateLabel(label: any): string;
    translateSectionName(name: any): string;
};
declare const previewHelpers: {
    createStrummingPatternPreviewContextFromConfigBody(configBody: any, options?: {}): {
        allowZwspSeparators: boolean;
        keyText: string;
        patterns: any[];
        patternsByIndex: Map<any, any>;
        tempoText: string;
        timeSignatureText: string;
    } | null;
    createPreviewTargetId: typeof createPreviewTargetId;
    createPreviewLineEntries(body: any, sourceLocation: any, allowZwspSeparators?: boolean): {
        isComment?: boolean | undefined;
        text: string;
        lineNumber: any;
        column: number;
    }[];
    escapeHtml: typeof escapeHtml;
    getEditorDataAttributes: typeof getEditorDataAttributes;
    getFenceHeaderEditorDataAttributes: typeof getFenceHeaderEditorDataAttributes;
    hasChordProgressionText: typeof hasChordProgressionText;
    renderChordProgressionLineCollection(lines: any): string;
    renderConfigStrummingPatternValue(patternLines: any, timeSignatureText: any, options: any): string;
    renderInlineText(value: any): string;
    renderEmptyBody: typeof renderEmptyFenceBody;
    renderLineCollection(lines: any, options?: {}): string;
    renderLyricLineCollection(lines: any): string;
    renderScore(body: string, sourceLocation: any): string;
    renderMixedLineCollection(lines: any): string;
    renderStrummingPatternCards: typeof renderStrummingPatternCards;
    renderStructureValue: typeof renderStructureValue;
    translateLabel(label: any): string;
    translateSectionName(name: any): string;
};
declare function renderOpenLyricFenceHtml(info: any, body: any, sourceLocation?: null, helpers?: {
    createStrummingPatternPreviewContextFromConfigBody(configBody: any, options?: {}): {
        allowZwspSeparators: boolean;
        keyText: string;
        patterns: any[];
        patternsByIndex: Map<any, any>;
        tempoText: string;
        timeSignatureText: string;
    } | null;
    createPreviewTargetId: typeof createPreviewTargetId;
    createPreviewLineEntries(body: any, sourceLocation: any, allowZwspSeparators?: boolean): {
        isComment?: boolean | undefined;
        text: string;
        lineNumber: any;
        column: number;
    }[];
    escapeHtml: typeof escapeHtml;
    getEditorDataAttributes: typeof getEditorDataAttributes;
    getFenceHeaderEditorDataAttributes: typeof getFenceHeaderEditorDataAttributes;
    hasChordProgressionText: typeof hasChordProgressionText;
    renderChordProgressionLineCollection(lines: any): string;
    renderConfigStrummingPatternValue(patternLines: any, timeSignatureText: any, options: any): string;
    renderInlineText(value: any): string;
    renderEmptyBody: typeof renderEmptyFenceBody;
    renderLineCollection(lines: any, options?: {}): string;
    renderLyricLineCollection(lines: any): string;
    renderScore(body: string, sourceLocation: any): string;
    renderMixedLineCollection(lines: any): string;
    renderStrummingPatternCards: typeof renderStrummingPatternCards;
    renderStructureValue: typeof renderStructureValue;
    translateLabel(label: any): string;
    translateSectionName(name: any): string;
}): any;
/**
 * What the markdown preview renders for a document with nothing in it.
 *
 * The markup belongs to the `Config` fence definition — the one part every
 * song needs, and so the one a blank document starts from — so this only
 * looks the definition up, the way `renderOpenLyricFenceHtml` does for a
 * written fence.
 */
declare function renderOpenLyricEmptyDocumentHtml(helpers?: {
    createStrummingPatternPreviewContextFromConfigBody(configBody: any, options?: {}): {
        allowZwspSeparators: boolean;
        keyText: string;
        patterns: any[];
        patternsByIndex: Map<any, any>;
        tempoText: string;
        timeSignatureText: string;
    } | null;
    createPreviewTargetId: typeof createPreviewTargetId;
    createPreviewLineEntries(body: any, sourceLocation: any, allowZwspSeparators?: boolean): {
        isComment?: boolean | undefined;
        text: string;
        lineNumber: any;
        column: number;
    }[];
    escapeHtml: typeof escapeHtml;
    getEditorDataAttributes: typeof getEditorDataAttributes;
    getFenceHeaderEditorDataAttributes: typeof getFenceHeaderEditorDataAttributes;
    hasChordProgressionText: typeof hasChordProgressionText;
    renderChordProgressionLineCollection(lines: any): string;
    renderConfigStrummingPatternValue(patternLines: any, timeSignatureText: any, options: any): string;
    renderInlineText(value: any): string;
    renderEmptyBody: typeof renderEmptyFenceBody;
    renderLineCollection(lines: any, options?: {}): string;
    renderLyricLineCollection(lines: any): string;
    renderScore(body: string, sourceLocation: any): string;
    renderMixedLineCollection(lines: any): string;
    renderStrummingPatternCards: typeof renderStrummingPatternCards;
    renderStructureValue: typeof renderStructureValue;
    translateLabel(label: any): string;
    translateSectionName(name: any): string;
}): any;
/**
 * Unfold every Config extras disclosure inside `root` — the header's credit,
 * Duration, Theme, Genre, Style, Keywords, Scripture, Year, Melody, Album,
 * Songbook and Version rows and its Attachments list.
 *
 * The panel renders them folded (`renderConfigExtras`), which is a reader's
 * convenience — a picture of the song has nothing to click, so a printout, an
 * export image, an exported HTML surface and the `Info` card all run this over
 * the markup they were built from and show the facts the way the plain-text
 * forms list them. The `<details>` becomes a plain block of the same class and
 * its summary goes: merely opening it would still draw the toggle row, and an
 * empty `<details>` would grow the browser's own "Details" label instead.
 *
 * The strumming pattern cards and the sheet music fold away too, so they are
 * unfolded with them.
 */
declare function expandOpenLyricExtras(root: any): void;
export { OPEN_LYRIC_PATTERN_TARGET_ID_PREFIX, countStrummingPatternBeats, createBlankStrummingPattern, createChordedLyricTextLines, createPreviewHelpers, createPreviewLineEntries, createStrummingPatternPreviewContextFromConfigBody, createStrummingPatternPreviewContextFromMarkdown, escapeHtml, expandOpenLyricExtras, forgetOpenScores, getPreviewSourceLocation, getScoreDisclosureAttributes, isChordOnlyLineText, isElementShown, isProgressionLineText, normalizeMarkdownRenderableUrls, parseStrummingPatterns, parseStrummingPatternSteps, previewHelpers, renderInlineTextPlainText, renderOpenLyricEmptyDocumentHtml, renderOpenLyricFenceHtml, renderStrummingPatternGrid, resizeStrummingPattern, sanitizeHtml, translatePreviewLabel, };
