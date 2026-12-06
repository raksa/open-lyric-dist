import { type SpellcheckNotationSplice } from './spellcheck-notation.js';
/** Config fields whose values are notation or identifiers, never prose. */
declare const SPELLCHECK_SKIPPED_CONFIG_FIELDS: Set<string>;
interface SpellcheckIgnoredRange {
    start: number;
    end: number;
}
/**
 * Receives one stretch of checkable text: `text` starts at 1-based
 * `columnOffset` on `lineNumber`. Words overlapping `ignoredRanges` (offsets
 * into `text`) are links, code or directives — not words. `notationRanges` are
 * chord annotations and bar markers a word reads *through*: they are left out
 * before words are matched, so `ឧ|[D]ត្តម` is the one word `ឧត្តម`.
 */
type SpellcheckSegmentVisitor = (text: string, lineNumber: number, columnOffset: number, ignoredRanges: SpellcheckIgnoredRange[], notationRanges: SpellcheckIgnoredRange[]) => void;
interface SpellcheckTokenPattern {
    languageCode: string;
    pattern: RegExp;
    /**
     * The character this language links the pieces of one written word with —
     * a hyphen, in a word spread over its notes (`ហា-លេ-លូ-យ៉ា`) or broken at
     * the end of a line. Words linked by it, with nothing else between them,
     * are reported with the chain read as one word
     * ({@link SpellcheckOccurrence.compound}).
     */
    compoundJoiner?: string;
}
interface SpellcheckOccurrence {
    languageCode: string;
    /** The word as read — notation inside it left out. */
    word: string;
    lineNumber: number;
    /** 1-based, inclusive. */
    startColumn: number;
    /** 1-based, exclusive. The range covers any notation inside the word. */
    endColumn: number;
    /**
     * The notation inside the range, by offset into `word` — present only when
     * there is some. `restoreSpellcheckNotation` puts it back into a
     * replacement.
     */
    notation?: SpellcheckNotationSplice[];
    /**
     * Only on a word linked to its neighbours by its language's
     * `compoundJoiner`: the whole chain read as one word, the joiners left out
     * (`ហា-លេ-លូ-យ៉ា` → `ហាលេលូយ៉ា`) — the same text on every word of the
     * chain. A word its provider rejects is no misspelling when the provider
     * accepts this one.
     */
    compound?: string;
}
/** One word {@link matchSpellcheckWords} found — offsets into the scanned text. */
interface SpellcheckWordMatch {
    word: string;
    start: number;
    /** Exclusive; covers any notation inside the word. */
    end: number;
    notation: SpellcheckNotationSplice[];
    /**
     * Set only when a `compoundJoiner` is given — how the word stands to its
     * neighbours, read with notation left out. `joinsPrevious`: the joiner
     * alone stands between it and the match before it. `opensText`: nothing but
     * whitespace comes before it. `breaksAtEnd`: the joiner, then nothing but
     * whitespace, ends the text — a word broken at the end of a line.
     */
    joinsPrevious?: true;
    opensText?: true;
    breaksAtEnd?: true;
}
declare function overlapsIgnoredRange(start: any, end: any, ranges: any): any;
/**
 * Every match of `pattern` (global) in `text` that is a word to check. The
 * text is read with `notationRanges` left out, so notation written mid-word
 * joins the two halves; a match overlapping `ignoredRanges` is dropped. With
 * a `compoundJoiner`, each match also says how the joiner links it to its
 * neighbours (see {@link SpellcheckWordMatch}).
 */
declare function matchSpellcheckWords(text: string, pattern: RegExp, ignoredRanges?: readonly SpellcheckIgnoredRange[], notationRanges?: readonly SpellcheckIgnoredRange[], compoundJoiner?: string): SpellcheckWordMatch[];
/**
 * Walk a document's lines fence by fence and hand every checkable stretch of
 * text to `visit`: markdown prose (minus code, links, URLs, HTML), lyric and
 * free-text lines (minus `{directives}`, read through `[chords]` and `|` bar
 * markers), sung outro lines, and prose config values. Generic code fences
 * and notation-only config fields are skipped. `targetLineNumbers` limits
 * which lines are visited while still tracking fence state from the top of the
 * document.
 */
declare function visitSpellcheckSegments(lines: readonly string[], visit: SpellcheckSegmentVisitor, targetLineNumbers?: Set<number> | null): void;
declare function getGlobalPattern(pattern: RegExp): RegExp;
/**
 * `lineNumbers` plus the lines a broken word ties them to, for a check of
 * some lines only. A word broken at the end of a line (`…លេ-`) is read with
 * its continuation at the start of the next line that is not blank, so one
 * of the two lines alone would be read as half a word. Added: every line
 * reached from a given line through such breaks, up and down, and the line
 * after each given line — its first word may have just gained or lost the
 * line it continues. The same set comes back when no joiner is given.
 */
declare function expandCompoundLineNumbers(lines: readonly string[], lineNumbers: Set<number>, compoundJoiners: readonly string[]): Set<number>;
/**
 * Every word of every given language in the document's checkable text, in
 * document order — the occurrence list a host checks against its providers.
 *
 * For a language with a `compoundJoiner`, words linked by it are chained and
 * each carries the chain read as one word (`compound`): words on one line
 * with the joiner alone between them, and a word broken at the end of a line
 * with the word that opens the next line — blank lines between them skipped,
 * anything else between them (a comment, a fence, another section) ending the
 * chain. `targetLineNumbers` limits the lines read; pass a set
 * {@link expandCompoundLineNumbers} has completed, so no chain is cut short.
 */
declare function collectSpellcheckOccurrences(lines: readonly string[], tokenPatterns: readonly SpellcheckTokenPattern[], targetLineNumbers?: Set<number> | null): SpellcheckOccurrence[];
export { collectSpellcheckOccurrences, expandCompoundLineNumbers, getGlobalPattern, matchSpellcheckWords, overlapsIgnoredRange, SPELLCHECK_SKIPPED_CONFIG_FIELDS, visitSpellcheckSegments, };
export type { SpellcheckIgnoredRange, SpellcheckOccurrence, SpellcheckSegmentVisitor, SpellcheckTokenPattern, SpellcheckWordMatch, };
