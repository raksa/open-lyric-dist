import type { OpenLyricTheme } from './types.js';
/**
 * Self-contained Monaco boot for the standalone `Editor`.
 *
 * It reuses the same lazy runtime chunk the app uses (`monaco-runtime.ts`,
 * cached as an ES module) but wires nothing into the global app: no
 * `state.editor`, no `refs`. Language + theme registration is globally
 * idempotent, so any number of standalone editors share one registration.
 */
import type * as MonacoRuntimeNamespace from '../../scripts/monaco-runtime.js';
type MonacoRuntimeModule = typeof MonacoRuntimeNamespace;
export type MonacoNamespace = MonacoRuntimeModule['monaco'];
/** Loader for the Monaco runtime chunk; injectable for tests / embeds. */
export type LoadMonacoResources = () => Promise<Partial<MonacoRuntimeModule>> | Partial<MonacoRuntimeModule>;
export declare const defaultLoadMonacoResources: LoadMonacoResources;
/** Map a component theme to its registered Monaco theme name. */
export declare function getEditorThemeName(theme: OpenLyricTheme): string;
/**
 * Monaco's own class for an element that carries its theme colour variables
 * (`--vscode-*`): the standalone theme service defines them on
 * `.monaco-editor, .monaco-diff-editor, .monaco-component`.
 */
export declare const MONACO_THEME_CONTAINER_CLASS = "monaco-component";
/**
 * Mark the element an editor is created in so Monaco's theme colours reach
 * the widgets it mounts *beside* the editor rather than inside it.
 *
 * With `fixedOverflowWidgets` the context menu opens in a shadow root whose
 * host Monaco appends to the editor's container — a sibling of
 * `.monaco-editor`, not a descendant. Custom properties inherit through the
 * shadow boundary, but nothing above the host defines them, so the menu's
 * `var(--vscode-menu-background)` resolved to nothing and its items were
 * drawn straight over the text. The class adds only those variables (and
 * `forced-color-adjust: none`); the shadow root still keeps the page's own
 * styles (link underlines and the like) out of the menu.
 */
export declare function markMonacoThemeContainer(container: HTMLElement): void;
/**
 * Load Monaco, configure its web worker once, and register the Open Lyric
 * language + themes (idempotent). Returns the Monaco namespace.
 */
export declare function loadOpenLyricMonaco(loadResources: LoadMonacoResources): Promise<MonacoNamespace>;
export {};
