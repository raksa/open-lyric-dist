import { CONFIG_LOCALE_VALUES } from './config-locales.js';
declare function escapeRegex(value: any): any;
declare const LANGUAGE_ID = "markdown-ol";
declare const LANGUAGE_THEME = "open-lyric-light";
declare const DARK_LANGUAGE_THEME = "open-lyric-dark";
declare const BS_LANGUAGE_THEME = "open-lyric-light-bs";
declare const BS_DARK_LANGUAGE_THEME = "open-lyric-dark-bs";
/** Registered Monaco theme per app theme — the only place the mapping lives. */
declare const MONACO_THEME_BY_APP_THEME: {
    light: string;
    dark: string;
    'light-bs': string;
    'dark-bs': string;
};
declare const DEFAULT_THEME = "dark";
declare const THEME_STORAGE_KEY = "open-lyric-editor-theme";
declare const LEGACY_THEME_STORAGE_KEY = "editor-theme";
declare const MARKER_OWNER = "open-lyric-lexical";
declare const VALIDATION_DELAY_MS = 150;
declare const ZERO_WIDTH_SPACE = "\u200B";
declare const MONACO_WORD_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?\u200B";
declare const MONACO_WORD_PATTERN: RegExp;
declare const FORM_SECTION_NAMES: string[];
declare const LYRIC_SECTION_NAMES: string[];
declare const INSTRUMENTAL_SECTION_NAMES: string[];
declare const FREE_TEXT_SECTION_NAMES: string[];
declare const NUMBERED_SECTION_NAMES: string[];
declare const CONFIG_FIELD_NAMES: string[];
declare const CONFIG_FIELD_ALIASES: {
    'Strumming Pattern': string;
};
declare const CONFIG_FIELD_MATCH_NAMES: string[];
declare const CONFIG_REQUIRED_FIELD_NAMES: string[];
declare const CONFIG_MULTILINE_FIELD_NAMES: string[];
declare const CONFIG_KEY_VALUES: string[];
declare const CONFIG_ENUM_FIELD_VALUES: {
    Key: string[];
    Time: string[];
};
declare const CONFIG_PATTERN_FIELD_VALUES: {
    Tempo: RegExp;
    Year: RegExp;
    Version: RegExp;
    Capo: RegExp;
    CCLI: RegExp;
    Duration: RegExp;
};
/** What a value failing its {@link CONFIG_PATTERN_FIELD_VALUES} pattern is told. */
declare const CONFIG_PATTERN_FIELD_MESSAGES: {
    Tempo: string;
    Year: string;
    Version: string;
    Capo: string;
    CCLI: string;
    Duration: string;
};
declare const CONFIG_LOCALE_SEPARATOR = ",";
/**
 * True when the text is written in a script a REGISTERED language plugin
 * claims, via that plugin's `baseLetterPattern`.
 *
 * Registry-driven, with no pattern of its own: with no language plugin
 * composed this is always false, and every "does this text need
 * script-specific handling?" branch below stays off. That is the point — the
 * core carries no script's character range.
 */
declare function hasScriptBaseLetter(value: any): boolean;
/**
 * True when the text carries a registered language's invisible word separator
 * AND is written in that language's script — i.e. those zero-width characters
 * are real word boundaries, not stray invisible junk to strip.
 */
declare function shouldAllowInvisibleWordSeparators(value: any, contextValue?: any): boolean;
/**
 * Repair whitespace typed between words of a script that separates them
 * invisibly, rewriting each run to the language's own separator.
 *
 * The rule comes entirely from the plugin — `wordSeparatorPattern` (whose
 * first capture group is the character to keep) plus `wordSeparator`. Used by
 * paste handling and the Format action; a no-op with no such language
 * registered.
 */
declare function normalizeWordSeparators(value: any, options?: {}): any;
declare function isSpaceLikeCharacter(character: any, allowZeroWidthSpace?: boolean): boolean;
declare function getLeadingSpaceLikeLength(value: any, allowZeroWidthSpace?: boolean): number;
declare function trimSpaceLikeStart(value: any, allowZeroWidthSpace?: boolean): string;
declare function trimSpaceLikeEnd(value: any, allowZeroWidthSpace?: boolean): string;
declare function trimSpaceLikeText(value: any, allowZeroWidthSpace?: boolean): string;
declare function collapseSpaceLikeText(value: any, replacement?: string, allowZeroWidthSpace?: boolean): string;
declare function normalizeConfigFieldName(fieldName: any): any;
/**
 * Split a comma-separated value — `Locales`, `Score Notation` — into its
 * entries, each with the offsets it occupies inside the value text.
 *
 * The offsets are what make this shared: validation turns them into marker
 * columns, and the Monaco completion turns them into a replace range. Empty
 * segments (a stray or trailing comma) are kept rather than dropped — an empty
 * entry is a thing to report, so it must survive the parse.
 */
declare function parseConfigListEntries(value: any, allowZeroWidthSpace?: boolean): {
    text: string;
    startOffset: number;
    endOffset: number;
}[];
declare function isSupportedConfigLocale(value: any): boolean;
/**
 * The supported tag that only differs from `value` in case — `''` when the tag
 * is unknown however it is cased. Locale tags are written `en-US`, so a typed
 * `en-us` is a casing slip worth naming in the message rather than a different
 * value.
 */
declare function findCanonicalConfigLocale(value: any): string;
declare function normalizeStrummingPatternValue(value: any, allowZeroWidthSpace?: boolean): string;
declare function isValidStrummingPatternValue(value: any, allowZeroWidthSpace?: boolean): boolean;
declare const CHORD_KEY_GROUPS: {
    name: any;
    keys: any;
}[];
declare const CONFIG_HEADER_RE: RegExp;
declare const INTRO_HEADER_RE: RegExp;
declare const INSTRUMENTAL_HEADER_RE: RegExp;
declare const LYRIC_HEADER_RE: RegExp;
declare const FREE_TEXT_HEADER_RE: RegExp;
declare const CHORD_SYMBOL_SOURCE: string;
declare const CHORD_SYMBOL_RE: RegExp;
declare const CHORD_ANNOTATION_RE: RegExp;
declare const INTRO_DIRECTIVE_RE: RegExp;
declare const INSTRUMENTAL_DIRECTIVE_RE: RegExp;
declare const INTRO_OR_CUE_DIRECTIVE_RE: RegExp;
declare const REPEAT_SUFFIX_RE: RegExp;
declare function hasChordProgressionText(value: any, allowZeroWidthSpace?: boolean): boolean;
declare const DEFAULT_CONTENT: string;
declare const DEFAULT_PANEL_VISIBILITY: {
    editorVisible: boolean;
    previewVisible: boolean;
    openLyricVisible: boolean;
};
declare const DRAFT_STORAGE_KEY = "open-lyric-editor-draft";
declare const DEFAULT_EDITOR_MODE = "monaco";
declare const state: {
    editor: null;
    editorMode: string;
    currentDocumentContent: string;
    lastSavedContent: string;
    lastSavedUnsaved: boolean;
    fileName: string;
    sharedDocumentDate: string;
    openLyricPluginAvailable: boolean;
    openLyricHideKeys: boolean;
    openLyricHideLeadingBars: boolean;
    openLyricSimplifyChords: boolean;
    openLyricShowComments: boolean;
    openLyricShowNotes: boolean;
    openLyricShowScores: boolean;
    openLyricStructureKeys: {};
    theme: string;
    highlightInvisibleCharacters: boolean;
    panelSizeWeights: {
        editor: number;
        preview: number;
        openLyric: number;
    };
    editorVisible: boolean;
    openLyricVisible: boolean;
    previewVisible: boolean;
    spellcheckLanguageStates: {
        en: boolean;
    };
    dirty: boolean;
    unsaved: boolean;
    savesToFile: boolean;
    dragDepth: number;
    errorCount: number;
    validationTimer: number;
};
declare const runtime: {
    documentDraftSource: DocumentDraftSource | null;
    editorActivityCount: number;
    unsavedChangesToastTimer: number;
    pageNoticeTimer: number;
    pageNoticeReadAt: number;
    unloadAttemptCount: number;
    unloadAttemptResetTimer: number;
    languageRegistered: boolean;
    monacoBooted: boolean;
    autoSuggestEnabledContextKey: null;
    invisibleCharacterDecorations: null;
    invisibleCharacterHighlightContextKey: null;
    segmentationSelectionContextKey: null;
    dictionaryMenuDisposables: never[];
    dictionaryLookupKey: string;
    lineCommentMenuDisposable: null;
    manualWordCompletionProviderDisposable: null;
    manualWordSuggestionInitialExpiryMs: number;
    manualWordSuggestionSessionExpiryMs: number;
    spellcheckActionDisposables: Map<any, any>;
    spellcheckMenuDisposables: never[];
    spellcheckCustomDictionaryCommandDisposable: null;
    spellcheckContextKeys: Map<any, any>;
    spellcheckEnabledContextKey: null;
};
declare const refs: {
    app: Element | null;
    appLoading: HTMLElement | null;
    appLoadingMessage: HTMLElement | null;
    topbar: Element | null;
    cancelSharedLinkPasswordBtn: Element | null;
    closeResetExampleDialogBtn: Element | null;
    closeShareLinkBtn: Element | null;
    closeShareLinkQrFullscreenBtn: Element | null;
    closeSpellcheckCustomDictionaryBtn: Element | null;
    addSpellcheckCustomDictionaryWordBtn: Element | null;
    addSpellcheckCustomDictionaryExtraWordBtn: Element | null;
    copyShareLinkBtn: Element | null;
    copySpellcheckCustomDictionaryBtn: Element | null;
    copySpellcheckCustomDictionaryEmailBtn: Element | null;
    reportSpellcheckCustomDictionaryBtn: Element | null;
    editorActions: Element | null;
    editorActionsBtn: Element | null;
    editorActionsContextMenu: Element | null;
    editorActionsDivider: Element | null;
    editorActionsMenu: Element | null;
    editorModeToggleMenuSlot: Element | null;
    editorModeToggleToolbarSlot: Element | null;
    editorTranscriptLocaleSelect: Element | null;
    editorTranscriptUploadBtn: Element | null;
    editorTranscriptUploadDialog: Element | null;
    editorTranscriptUploadForm: Element | null;
    editorTranscriptUploadFileInput: Element | null;
    editorTranscriptUploadApiKeyInput: Element | null;
    editorTranscriptUploadLocaleSelect: Element | null;
    editorTranscriptUploadMessage: Element | null;
    editorTranscriptUploadPermissionTip: Element | null;
    editorTranscriptUploadPermissionInstructionBtn: Element | null;
    editorTranscriptUploadPermissionDialog: Element | null;
    closeEditorTranscriptUploadPermissionDialogBtn: Element | null;
    closeEditorTranscriptUploadBtn: Element | null;
    submitEditorTranscriptUploadBtn: Element | null;
    editorTranscriptBrowserWarning: Element | null;
    editorTranscriptDownloadChromeWarning: Element | null;
    editorTranscriptStatus: Element | null;
    editorTranscriptToggleBtn: Element | null;
    editorClearTextBtn: Element | null;
    editorCopyTextBtn: Element | null;
    editorRedoBtn: Element | null;
    editorResetBtn: Element | null;
    editorSaveBtn: Element | null;
    editorHost: Element | null;
    editorUndoBtn: Element | null;
    simpleEditorTextarea: Element | null;
    simpleEditorToggleControl: Element | null;
    simpleEditorToggle: Element | null;
    fileInput: Element | null;
    keyboardToggleBtn: Element | null;
    loadBlankExampleBtn: Element | null;
    loadSelectedExampleBtn: Element | null;
    newSongBtn: Element | null;
    openBtn: Element | null;
    parseRawTextBtn: Element | null;
    parseRawTextSubmitBtn: Element | null;
    resetExampleDialog: Element | null;
    resetExampleList: Element | null;
    rawTextImportDialog: Element | null;
    rawTextImportForm: Element | null;
    rawTextImportMessage: Element | null;
    rawTextImportTextarea: Element | null;
    clearSpellcheckCustomDictionaryBtn: Element | null;
    closeRawTextImportBtn: Element | null;
    saveBtn: Element | null;
    shareLinkBtn: Element | null;
    shareLinkDialog: Element | null;
    shareLinkEncryptionFields: Element | null;
    shareLinkEncryptionToggle: Element | null;
    shareLinkMessage: Element | null;
    shareLinkModeLinkInput: Element | null;
    shareLinkModeQrLinkInput: Element | null;
    shareLinkModeQrTextInput: Element | null;
    shareLinkPasswordConfirmInput: Element | null;
    shareLinkPasswordInput: Element | null;
    shareLinkQrTextChunkFields: Element | null;
    shareLinkQrTextChunkLengthInput: Element | null;
    shareLinkQrFullscreenDialog: Element | null;
    shareLinkQrFullscreenItems: Element | null;
    shareLinkQrFullscreenMessage: Element | null;
    shareLinkQrFullscreenPlaceholder: Element | null;
    shareLinkQrItems: Element | null;
    shareLinkQrMessage: Element | null;
    shareLinkQrPanel: Element | null;
    shareLinkQrPlaceholder: Element | null;
    shareLinkTextarea: Element | null;
    sharedLinkPasswordDialog: Element | null;
    sharedLinkPasswordForm: Element | null;
    sharedLinkPasswordInput: Element | null;
    sharedLinkPasswordMessage: Element | null;
    submitSharedLinkPasswordBtn: Element | null;
    downloadBtn: Element | null;
    copyOpenLyricTextBtn: Element | null;
    downloadOpenLyricImageBtn: Element | null;
    downloadOpenLyricPowerPointBtn: Element | null;
    editorVersionBadge: Element | null;
    openLyricOptions: Element | null;
    openLyricOptionsBtn: Element | null;
    openLyricOptionsMenu: Element | null;
    openLyricExportProgress: Element | null;
    openLyricExportProgressBar: Element | null;
    openLyricExportProgressLabel: Element | null;
    markdownPreviewOptions: Element | null;
    markdownPreviewHistory: Element | null;
    markdownPreviewUndoBtn: Element | null;
    markdownPreviewRedoBtn: Element | null;
    markdownPreviewOptionsBtn: Element | null;
    markdownPreviewOptionsMenu: Element | null;
    markdownPreviewExportProgress: Element | null;
    markdownPreviewExportProgressBar: Element | null;
    markdownPreviewExportProgressLabel: Element | null;
    markdownPreviewDocxFileNameInput: Element | null;
    downloadMarkdownPreviewImageBtn: Element | null;
    downloadMarkdownPreviewDocxBtn: Element | null;
    goToMarkdownDocBtn: Element | null;
    printOpenLyricBtn: Element | null;
    printMarkdownPreviewBtn: Element | null;
    previewOpenLyricHideBarsBtn: Element | null;
    previewOpenLyricHideKeysBtn: Element | null;
    previewOpenLyricShowCommentsToggle: Element | null;
    previewOpenLyricShowNotesToggle: Element | null;
    previewOpenLyricShowScoresToggle: Element | null;
    previewOpenLyricSimplifyBtn: Element | null;
    previewSettings: Element | null;
    previewSettingsBtn: Element | null;
    previewSettingsMenu: Element | null;
    previewStructureKeyNextBtn: Element | null;
    previewStructureKeyPreviousBtn: Element | null;
    previewStructureKeySelect: Element | null;
    formatDocumentBtn: Element | null;
    resetBtn: Element | null;
    resetPreviewTypographyBtn: Element | null;
    toggleChordBarsBtn: Element | null;
    toggleEditorBtn: Element | null;
    shellResizeHandles: Element | null;
    spellcheckToggleBtn: Element | null;
    toggleOpenLyricBtn: Element | null;
    togglePreviewBtn: Element | null;
    themeToggleBtn: Element | null;
    themeMenu: Element | null;
    topbarMeta: Element | null;
    topbarActions: Element | null;
    topbarActionsBtn: Element | null;
    topbarActionsMenu: Element | null;
    topbarResetBtn: Element | null;
    topbarSaveBtn: Element | null;
    topbarSaveHint: Element | null;
    saveHint: Element | null;
    songEditBtn: Element | null;
    songNewBtn: Element | null;
    editorPanel: Element | null;
    openLyricPanel: Element | null;
    openLyricPreview: Element | null;
    preview: Element | null;
    previewPanel: Element | null;
    shell: Element | null;
    spellcheckCustomDictionaryDialog: Element | null;
    spellcheckExcludedWordsList: Element | null;
    spellcheckCustomDictionaryEmptyState: Element | null;
    spellcheckCustomDictionaryLanguageSelect: Element | null;
    spellcheckCustomDictionaryExtraLanguageSelect: Element | null;
    spellcheckCustomDictionaryList: Element | null;
    spellcheckCustomDictionaryMessage: Element | null;
    spellcheckCustomDictionaryWordInput: Element | null;
    spellcheckCustomDictionaryExtraWordInput: Element | null;
    sharedDocumentDate: Element | null;
    status: Element | null;
    unsavedChangesToast: Element | null;
    unsavedChangesToastAttempts: Element | null;
    pageNotice: Element | null;
    pageNoticeText: Element | null;
    pageNoticeAction: Element | null;
    pageNoticeClose: Element | null;
};
/**
 * Re-resolve element refs after shell panel markup lands in the DOM.
 *
 * `refs` and the panel-visibility defaults are captured when this module
 * first evaluates, which may be before the surface classes install their
 * shell panel markup (`Editor.installShellMarkup()` and friends). Those
 * installers call this afterwards to fill in refs that were still null and
 * to re-seed the default panel visibility for panels that just appeared.
 * Refs that already resolved are left untouched, and the visibility
 * defaults are only re-seeded when they actually changed, so late or
 * repeated calls cannot clobber user panel toggles.
 */
declare function refreshElementRefs(): void;
/**
 * A date and time as the reader's browser writes them, in digits where it has
 * no dates in their language: Chrome writes `2026 M12 24` for a Khmer one.
 */
declare function formatDateTime(date: Date, options: Intl.DateTimeFormatOptions): string;
declare function setSharedDocumentDate(value: any): void;
declare function setStatus(message: any): void;
declare function supportsClipboardCopy(): boolean;
declare function supportsClipboardPaste(): boolean;
declare function syncEditorActivityState(): void;
declare function startEditorActivity(): () => void;
/**
 * Text that is typed but not in the document yet — the open fields of the
 * markdown preview. Whatever takes the document out of the page (Save,
 * download, share, leaving) asks for it first; loading another document drops
 * it.
 */
interface DocumentDraftSource {
    hasDirty(): boolean;
    /** `false` when something typed could not be written. */
    commitAll(options?: {
        keepOpen?: boolean;
    }): boolean;
    dropAll(): void;
}
declare function registerDocumentDraftSource(source: DocumentDraftSource | null): void;
declare function hasDirtyDocumentDrafts(): boolean;
declare function commitDocumentDrafts(options?: {
    keepOpen?: boolean;
}): boolean;
declare function dropDocumentDrafts(): void;
/**
 * Mirror the unsaved-changes flag onto the editor panel as `data-dirty`, which
 * is what paints the panel's red top border (`styles/shell.scss`), and onto
 * the editor tools menu's document group, whose Reset and Save buttons are
 * enabled only while there is something to discard or write.
 *
 * It tracks `state.dirty` exactly, so both markers mean the same condition the
 * unload guard prompts on — see
 * `OpenLyricEditorApplication.handleWindowBeforeUnload`. "Dirty" here means
 * *not written to disk*: every keystroke still autosaves the draft to browser
 * storage, so a reload restores the text either way.
 */
declare function syncEditorDirtyState(): void;
/**
 * Count one unload attempt and report how many more the guard will block.
 *
 * `0` means "let this one through" — the caller must not cancel the event.
 * The streak lapses `UNLOAD_ATTEMPT_RESET_MS` after the last attempt; the
 * timer only starts ticking once the native dialog is dismissed, because the
 * dialog blocks the renderer's event loop, so the window is measured from the
 * user's answer rather than from the keypress.
 */
declare function registerUnloadAttempt(): number;
/**
 * Drop the unload streak — on the reset timer, and whenever the document
 * stops being dirty (a save answers the question the streak was asking).
 */
declare function resetUnloadAttempts(): void;
/**
 * Show the unsaved-changes toast for an unload attempt.
 *
 * A `beforeunload` handler cannot put its own wording in the browser's dialog
 * — that text is fixed by the browser — so this is the only way to explain
 * *why* the reload was interrupted, and the only place the escape hatch can be
 * advertised. It paints behind the native dialog and stays up afterwards,
 * which is what the user sees when they cancel.
 */
declare function showUnsavedChangesToast(remainingAttempts?: number): void;
declare function hideUnsavedChangesToast(): void;
/**
 * Whether a change is lost when the page is closed, for who has not pressed
 * Save: each sentence is a label of its own.
 */
declare const KEPT_SENTENCES: string[];
/** The same in short, for who has pressed "Done" and looks at the song. */
declare const DONE_SENTENCES: string[];
/** The one button of a notice. */
interface PageNoticeAction {
    label: string;
    run: () => void;
}
/**
 * Say something over whatever view is open: the status line is behind a button
 * on a phone. Each sentence is a label of its own, for the page's language.
 */
declare function showPageNotice(sentences: string[], action?: PageNoticeAction | null, shownMs?: number): void;
declare function hidePageNotice(): void;
declare function updateStatus(): void;
declare function setErrorCount(nextErrorCount: any): void;
/**
 * A document this page shows but does not hold — the text lives with a host
 * outside the page (the VS Code preview webview's extension host), so neither
 * Monaco nor the simple-editor textarea is its surface. `getValue` must answer
 * synchronously with the text as of the last write; `setValue` takes the whole
 * next text and is the host's cue to persist it and re-render.
 */
interface ExternalDocumentSurface {
    getValue(): string;
    setValue(text: string): void;
}
/**
 * Make `surface` the document every read and write here goes through —
 * `getCurrentValue`, `replaceDocumentText`, `writeDocumentTextInPlace` and so
 * `replaceDocumentLineRange` — ahead of Monaco and the textarea, and the
 * reason the in-preview edit controls count as live (see
 * `hasExternalDocumentSurface`). For a page with no editor surface of its own;
 * `null` detaches it.
 */
declare function setExternalDocumentSurface(surface: ExternalDocumentSurface | null): void;
declare function hasExternalDocumentSurface(): boolean;
/** A change within one line, in the shape Monaco reports its changes in. */
interface DocumentLineChange {
    isFlush: false;
    changes: Array<{
        range: {
            startLineNumber: number;
            startColumn: number;
            endLineNumber: number;
            endColumn: number;
        };
        text: string;
    }>;
}
/**
 * Make the document writable before Monaco exists.
 *
 * In Monaco mode the document lives in Monaco's model, but Monaco loads
 * lazily — after the page is usable, and on a slow connection long after.
 * Until then the document is the text this module holds
 * (`state.currentDocumentContent`, what {@link getCurrentValue} reads), and a
 * write to it raises no editor event to re-render, autosave and flag as
 * unsaved from. `listener` is that fan-out
 * (`OpenLyricEditorApplication.handleEditorContentChange`), run synchronously
 * after each such write, as Monaco's change event would be, and told which line
 * the write changed if it was one: only that line's card is drawn again then.
 *
 * Registering it is also what makes that text a document surface at all
 * ({@link hasWritableDocumentSurface}): with nobody listening — a bare
 * component, a preview with no application behind it — a write would change
 * text that nothing shows or keeps, so it is refused instead. `null` detaches.
 */
declare function setPreBootDocumentListener(listener: ((change: DocumentLineChange | null) => void) | null): void;
/**
 * Hear of every {@link replaceDocumentLineRange} that returns `false`.
 *
 * Its callers keep their form open then, with what was typed in it, but
 * nothing says why — and a one-click control has no form, so it just seems
 * dead. The page says it for all of them from here. It runs before the caller
 * gets its `false`, which leaves the last word to a caller with something more
 * exact to say. `null` detaches.
 */
declare function setRefusedDocumentWriteListener(listener: (() => void) | null): void;
/**
 * Whether a write to the document has somewhere to land: a host-held
 * document, the simple editor's textarea, Monaco — or, before Monaco has
 * booted, the text held here once the application listens for its changes.
 *
 * The one test behind every in-preview edit control (`canEditPreviewSections`,
 * `getLiveDocumentModel`): a control is offered exactly where
 * {@link replaceDocumentLineRange} can take its edit.
 */
declare function hasWritableDocumentSurface(): boolean;
declare function getCurrentValue(): any;
declare function setCurrentDocumentContent(value: any): void;
declare function setSimpleEditorValue(value: any): void;
/**
 * Load a document into the editor the way a select-all + paste does, so the
 * text it replaces stays undoable. Every programmatic write of the whole
 * document goes through here.
 *
 * Only the surface the user is actually typing into gets the history-aware
 * write. Its change event is also the one the app reads the document back
 * from, and the load swallows exactly one echo of itself
 * (`DocumentController.pendingProgrammaticDocument`), so the other surface
 * takes a silent assignment and goes first. In simple mode that leaves Monaco
 * holding the previous text — the state it is already in after any typing
 * there, and `setEditorMode()` re-syncs it on the way back.
 */
declare function replaceDocumentText(value: any): void;
/**
 * The pure text half of {@link replaceDocumentLineRange} — kept separate so the
 * write-back rule ("given this source and this input, the document becomes
 * exactly that") can be asserted without an editor surface in play.
 *
 * `endLineNumber === startLineNumber - 1` is the insertion form: nothing is
 * consumed and `nextLines` land before `startLineNumber`. That is what an
 * empty fence body needs, since it has no lines of its own to replace.
 */
declare function replaceTextLineRange(text: any, startLineNumber: any, endLineNumber: any, nextLines: any): string | null;
/**
 * Read lines `startLineNumber`..`endLineNumber` of the live document.
 *
 * The preview seeds its in-place editors from here rather than from the
 * rendered DOM: a rendered line is escaped, comment-filtered, possibly
 * transposed output, while this is the notation the user is about to edit.
 *
 * Returns `null` when the range is not addressable, which callers read as
 * "do not open an editor over this".
 */
declare function readDocumentLineRange(startLineNumber: any, endLineNumber: any): string[] | null;
/**
 * Replace a line range of the document, whichever surface is live.
 *
 * Every in-preview edit has to end up here rather than in the DOM: the preview
 * is a projection of the document, so an edit is a text edit and the panel
 * re-renders from the new text. Monaco gets a ranged `executeEdits` between two
 * undo stops, so one user action is one undo step and the surrounding selection
 * survives; a page whose Monaco has not booted (or that is on the simple
 * textarea) falls back to the whole-document write, which is history-aware on
 * its own surface. Both paths produce the text {@link replaceTextLineRange}
 * computes.
 *
 * Returns whether the document then holds that text: `false` for a range that
 * is not addressable, and for a write no surface took — a host that refused
 * it, a page with nothing to hold it. A caller keeps its form open on `false`,
 * with what was typed, instead of closing it over an edit that went nowhere;
 * the reader is told through {@link setRefusedDocumentWriteListener}.
 */
declare function replaceDocumentLineRange(startLineNumber: any, endLineNumber: any, nextLines: any): boolean;
declare function clearDocumentEditSnapshots(): void;
/**
 * A load is a step of the history too. Monaco and the textarea record the one
 * they are given; as long as Monaco is not there, the pairs have to.
 */
declare function recordDocumentLoad(before: string, after: string): void;
declare function canUndoDocumentEdit(): boolean;
declare function canRedoDocumentEdit(): boolean;
/**
 * Undo the last document edit on whichever surface is live, without moving
 * focus. Returns whether anything changed.
 */
declare function undoDocumentEdit(): boolean;
/** The {@link undoDocumentEdit} counterpart. */
declare function redoDocumentEdit(): boolean;
/**
 * Create the Monaco editor over a document that may already have been edited
 * from the preview while Monaco was loading.
 *
 * Those edits are the document's history so far, one snapshot pair each, and
 * from here on Monaco's model is the history ({@link getHistoryMonacoModel})
 * and the pairs are no longer consulted. Handing Monaco the current text would
 * therefore make every one of them impossible to take back. So the editor is
 * created on the text the chain started from and each pair is replayed as one
 * edit between two undo stops — the way a booted editor would have received
 * it. Steps the reader had already undone are replayed and undone again, so
 * Redo still has them.
 *
 * `createEditor(text)` returns the editor created with that text. It always
 * ends up holding `currentText` (as Monaco spells it: its own line ending, no
 * byte order mark); a history that cannot be reproduced as edits is dropped
 * rather than risk the text. Call it before any change listener is attached:
 * none of this is a change to the document.
 */
declare function createEditorWithDocumentHistory(createEditor: any, currentText: any): any;
/**
 * A clean document can be `unsaved` too: a draft that boot restored, a song
 * from a link. It has something to save, but nothing to go back to, and nothing
 * to ask about on leaving.
 */
declare function markDirty(nextDirty: any, { unsaved }?: {
    unsaved?: any;
}): void;
/** What of the document is saved, for {@link restoreSavedState}. */
declare function readSavedState(): {
    dirty: boolean;
    unsaved: boolean;
    lastSavedContent: string;
    lastSavedUnsaved: boolean;
};
declare function restoreSavedState({ dirty, unsaved, ...baseline }: ReturnType<typeof readSavedState>): void;
declare function setDropActive(active: any): void;
declare const constants: {
    LANGUAGE_ID: string;
    LANGUAGE_THEME: string;
    DARK_LANGUAGE_THEME: string;
    BS_LANGUAGE_THEME: string;
    BS_DARK_LANGUAGE_THEME: string;
    MONACO_THEME_BY_APP_THEME: {
        light: string;
        dark: string;
        'light-bs': string;
        'dark-bs': string;
    };
    DEFAULT_THEME: string;
    THEME_STORAGE_KEY: string;
    MARKER_OWNER: string;
    VALIDATION_DELAY_MS: number;
    MONACO_WORD_PATTERN: RegExp;
    MONACO_WORD_SEPARATORS: string;
    DEFAULT_CONTENT: string;
    DEFAULT_PANEL_VISIBILITY: {
        editorVisible: boolean;
        previewVisible: boolean;
        openLyricVisible: boolean;
    };
    DRAFT_STORAGE_KEY: string;
    DEFAULT_EDITOR_MODE: string;
    CHORD_SYMBOL_SOURCE: string;
    CHORD_SYMBOL_RE: RegExp;
    CHORD_ANNOTATION_RE: RegExp;
    INTRO_DIRECTIVE_RE: RegExp;
    INTRO_OR_CUE_DIRECTIVE_RE: RegExp;
    INSTRUMENTAL_DIRECTIVE_RE: RegExp;
    REPEAT_SUFFIX_RE: RegExp;
};
declare const grammar: {
    FORM_SECTION_NAMES: string[];
    LYRIC_SECTION_NAMES: string[];
    INSTRUMENTAL_SECTION_NAMES: string[];
    FREE_TEXT_SECTION_NAMES: string[];
    NUMBERED_SECTION_NAMES: string[];
    CONFIG_FIELD_ALIASES: {
        'Strumming Pattern': string;
    };
    CONFIG_FIELD_NAMES: string[];
    CONFIG_FIELD_MATCH_NAMES: string[];
    CONFIG_REQUIRED_FIELD_NAMES: string[];
    CONFIG_MULTILINE_FIELD_NAMES: string[];
    CONFIG_KEY_VALUES: string[];
    CONFIG_LOCALE_SEPARATOR: string;
    CONFIG_LOCALE_VALUES: string[];
    CONFIG_ENUM_FIELD_VALUES: {
        Key: string[];
        Time: string[];
    };
    CONFIG_PATTERN_FIELD_VALUES: {
        Tempo: RegExp;
        Year: RegExp;
        Version: RegExp;
        Capo: RegExp;
        CCLI: RegExp;
        Duration: RegExp;
    };
    CONFIG_PATTERN_FIELD_MESSAGES: {
        Tempo: string;
        Year: string;
        Version: string;
        Capo: string;
        CCLI: string;
        Duration: string;
    };
    CHORD_KEY_GROUPS: {
        name: any;
        keys: any;
    }[];
    CONFIG_HEADER_RE: RegExp;
    INTRO_HEADER_RE: RegExp;
    INSTRUMENTAL_HEADER_RE: RegExp;
    LYRIC_HEADER_RE: RegExp;
    FREE_TEXT_HEADER_RE: RegExp;
};
declare const helpers: {
    escapeRegex: typeof escapeRegex;
    startEditorActivity: typeof startEditorActivity;
    setStatus: typeof setStatus;
    syncEditorActivityState: typeof syncEditorActivityState;
    updateStatus: typeof updateStatus;
    setErrorCount: typeof setErrorCount;
    getCurrentValue: typeof getCurrentValue;
    markDirty: typeof markDirty;
    setCurrentDocumentContent: typeof setCurrentDocumentContent;
    setSimpleEditorValue: typeof setSimpleEditorValue;
    setSharedDocumentDate: typeof setSharedDocumentDate;
    setDropActive: typeof setDropActive;
    supportsClipboardCopy: typeof supportsClipboardCopy;
    supportsClipboardPaste: typeof supportsClipboardPaste;
};
export { CHORD_ANNOTATION_RE, CHORD_KEY_GROUPS, CHORD_SYMBOL_RE, CHORD_SYMBOL_SOURCE, collapseSpaceLikeText, CONFIG_ENUM_FIELD_VALUES, CONFIG_FIELD_ALIASES, CONFIG_FIELD_NAMES, CONFIG_FIELD_MATCH_NAMES, CONFIG_HEADER_RE, CONFIG_KEY_VALUES, CONFIG_LOCALE_SEPARATOR, CONFIG_LOCALE_VALUES, CONFIG_MULTILINE_FIELD_NAMES, CONFIG_PATTERN_FIELD_MESSAGES, CONFIG_PATTERN_FIELD_VALUES, CONFIG_REQUIRED_FIELD_NAMES, BS_DARK_LANGUAGE_THEME, BS_LANGUAGE_THEME, DARK_LANGUAGE_THEME, MONACO_THEME_BY_APP_THEME, DEFAULT_CONTENT, DEFAULT_EDITOR_MODE, DEFAULT_PANEL_VISIBILITY, DEFAULT_THEME, DRAFT_STORAGE_KEY, FORM_SECTION_NAMES, FREE_TEXT_HEADER_RE, FREE_TEXT_SECTION_NAMES, getLeadingSpaceLikeLength, hasScriptBaseLetter, INSTRUMENTAL_DIRECTIVE_RE, INSTRUMENTAL_HEADER_RE, INSTRUMENTAL_SECTION_NAMES, INTRO_DIRECTIVE_RE, INTRO_OR_CUE_DIRECTIVE_RE, INTRO_HEADER_RE, isSpaceLikeCharacter, isValidStrummingPatternValue, LANGUAGE_ID, LANGUAGE_THEME, LEGACY_THEME_STORAGE_KEY, LYRIC_HEADER_RE, LYRIC_SECTION_NAMES, MARKER_OWNER, MONACO_WORD_PATTERN, MONACO_WORD_SEPARATORS, NUMBERED_SECTION_NAMES, normalizeWordSeparators, normalizeStrummingPatternValue, REPEAT_SUFFIX_RE, THEME_STORAGE_KEY, VALIDATION_DELAY_MS, ZERO_WIDTH_SPACE, canRedoDocumentEdit, canUndoDocumentEdit, clearDocumentEditSnapshots, constants, createEditorWithDocumentHistory, formatDateTime, escapeRegex, findCanonicalConfigLocale, recordDocumentLoad, redoDocumentEdit, undoDocumentEdit, getCurrentValue, grammar, hasChordProgressionText, hasExternalDocumentSurface, hasWritableDocumentSurface, helpers, hidePageNotice, hideUnsavedChangesToast, isSupportedConfigLocale, markDirty, normalizeConfigFieldName, parseConfigListEntries, refreshElementRefs, refs, registerUnloadAttempt, readDocumentLineRange, readSavedState, replaceDocumentLineRange, replaceDocumentText, replaceTextLineRange, resetUnloadAttempts, restoreSavedState, runtime, shouldAllowInvisibleWordSeparators, showPageNotice, DONE_SENTENCES, KEPT_SENTENCES, showUnsavedChangesToast, startEditorActivity, setCurrentDocumentContent, setDropActive, setErrorCount, setExternalDocumentSurface, setPreBootDocumentListener, setRefusedDocumentWriteListener, setSimpleEditorValue, setSharedDocumentDate, setStatus, state, supportsClipboardCopy, supportsClipboardPaste, syncEditorActivityState, commitDocumentDrafts, dropDocumentDrafts, hasDirtyDocumentDrafts, registerDocumentDraftSource, syncEditorDirtyState, trimSpaceLikeEnd, trimSpaceLikeStart, trimSpaceLikeText, updateStatus, };
export type { ExternalDocumentSurface };
