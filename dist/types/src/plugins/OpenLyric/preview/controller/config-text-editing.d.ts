/** The field on `lineNumber` as the document holds it: lines and value. */
declare function readConfigTextField(lineNumber: number, fieldName: string): {
    startLine: number;
    lines: string[];
    value: string;
    write: (nextValue: string) => string[] | null;
} | null;
declare function applyPreviewControllerConfigTextEditingMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerConfigTextEditingMethods, readConfigTextField };
