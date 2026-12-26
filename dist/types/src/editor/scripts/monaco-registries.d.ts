/**
 * Where Monaco keeps its menu items, commands and shortcuts, which its public
 * API leaves out. They bring a good part of Monaco along, so they are loaded
 * with it (`loadMonacoRegistries` in `app/MonacoFeatureController.ts`), and not
 * by a reader who never opens the text panel.
 */
export { MenuId, MenuRegistry, } from 'monaco-editor/platform/actions/common/actions.js';
export { CommandsRegistry } from 'monaco-editor/platform/commands/common/commands.js';
export { ContextKeyExpr } from 'monaco-editor/platform/contextkey/common/contextkey.js';
export { KeybindingsRegistry } from 'monaco-editor/platform/keybinding/common/keybindingsRegistry.js';
export { EditorContextKeys } from 'monaco-editor/editor/common/editorContextKeys.js';
export { PasteAction } from 'monaco-editor/editor/contrib/clipboard/browser/clipboard.js';
