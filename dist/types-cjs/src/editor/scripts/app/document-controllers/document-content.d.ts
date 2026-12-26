/** What people call a document: its song's title, else its file's name. */
declare function getDocumentTitle(content: string, fileName: string): string;
declare function applyDocumentControllerContentMethods(DocumentControllerClass: any): void;
export { applyDocumentControllerContentMethods, getDocumentTitle };
