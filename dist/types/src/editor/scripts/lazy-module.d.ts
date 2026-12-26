/**
 * Parts of the program that are loaded when they are first needed: what draws a
 * picture, packs a Word file, makes a QR code. By then a phone may have lost
 * its connection.
 */
/**
 * Loads a module once. A failure is forgotten, so the next call tries again
 * instead of failing until the page is reloaded. The caller passes an
 * `import()` with a literal specifier, for the bundler to see it.
 */
declare function createLazyModuleLoader<T>(importModule: () => Promise<T>): () => Promise<T>;
/** How long the line of a failed export stays: long enough to be read. */
declare const EXPORT_FAILURE_SHOWN_MS = 6000;
/** What that line says: the connection is something the reader can do about. */
declare function getExportFailureLabel(error: unknown, label?: string): string;
export { createLazyModuleLoader, EXPORT_FAILURE_SHOWN_MS, getExportFailureLabel, };
