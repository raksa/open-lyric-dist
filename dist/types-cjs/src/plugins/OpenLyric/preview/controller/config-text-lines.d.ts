/**
 * How the free text of a `Config` field is read from its source lines and
 * written back into them. No page here: the MCP server uses it too.
 */
/** `- Title:   Amazing Grace` → prefix, field name, separator, value. */
declare const CONFIG_FIELD_LINE_RE: RegExp;
/**
 * What a reader types has to stay one line of a `Config` field.
 *
 * Newlines are the only characters that could turn one field into two — a
 * pasted multi-line value is the realistic way in — so they collapse to
 * spaces; the surrounding whitespace goes because the source line's own
 * separator supplies it.
 */
declare function normalizeConfigTextValue(value: unknown): string;
/** Whether the words of this field may go on below its line. */
declare function isLongField(fieldName: string): boolean;
/** A value as it reads back once it is written. */
declare function normalizeFieldValue(fieldName: string, value: unknown): string;
/** The line as it should read once `nextValue` is in it, or `null`. */
declare function buildConfigTextFieldLine(sourceLine: unknown, fieldName: string, nextValue: unknown): string | null;
/** The field's current value as the document holds it, or `null`. */
declare function readConfigTextFieldValue(sourceLine: unknown, fieldName: string): string | null;
/** The field's lines once `nextValue` is in them, or `null`. */
declare function buildConfigTextFieldLines(sourceLines: string[], fieldName: string, nextValue: unknown): string[] | null;
export { CONFIG_FIELD_LINE_RE, buildConfigTextFieldLine, buildConfigTextFieldLines, isLongField, normalizeConfigTextValue, normalizeFieldValue, readConfigTextFieldValue, };
