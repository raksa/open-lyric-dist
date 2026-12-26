import { type TextSource } from './text-source.js';
/** The lines of a text as they read, for a place that knows no Markdown. */
declare function listPlainLines({ style, text }: TextSource): string[];
declare function applyPreviewControllerTextOnSongMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerTextOnSongMethods, listPlainLines };
