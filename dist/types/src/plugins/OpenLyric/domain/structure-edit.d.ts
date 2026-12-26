/**
 * Every write to the song order — the `- Structure:` line of the `Config`
 * fence — in one place, as pure functions: the document text goes in, one
 * line-range edit comes out, and the caller hands it to
 * `replaceDocumentLineRange`.
 *
 * The value is a compact code (`IV1CV2CBCx2O`) that is easy to break by
 * splicing its text: taking out the step between two equal neighbours leaves
 * the same part twice in a row, and `I` written straight before `S` reads back
 * as `IS`, an Instrumental. So nothing here edits the text of the value. Each
 * operation reads the steps, changes the list, and writes the whole value again
 * through {@link formatStructureSteps}, which merges equal neighbours into a
 * repeat, keeps codes apart that would read as another code, and refuses to
 * return anything that does not read back as the steps it was given.
 *
 * No DOM, no controller, no document surface. A result is either an edit
 * (`startLine`, `endLine`, `nextLines`, …) or `{ refused: <reason> }`, the
 * reasons being {@link STRUCTURE_REFUSAL}; {@link isStructureRefusal} tells
 * them apart. The notation the parser accepts is not changed by any of it.
 */
/**
 * Why an operation wrote nothing. Codes, not sentences: the caller owns the
 * words and their translation.
 */
declare const STRUCTURE_REFUSAL: {
    /** The document has no `Config` section. */
    readonly noConfig: "no-config";
    /** The `Config` has no `- Structure:` line. */
    readonly noStructure: "no-structure";
    /** The value is not a list of steps: wrapped, spaced out, or not codes. */
    readonly unreadable: "unreadable";
    /** The name is not a section the notation has. */
    readonly unknownPart: "unknown-part";
    /** Sheet music is never a step of the song order. */
    readonly score: "score";
    /** No section of the document has that name. */
    readonly undeclaredPart: "undeclared-part";
    /** The song order already names the part. */
    readonly alreadyInOrder: "already-in-order";
    /** The song order does not name the part. */
    readonly notInOrder: "not-in-order";
    /** There is no step at that place. */
    readonly noStep: "no-step";
    /** The step at that place is not the part the caller expected. */
    readonly stale: "stale";
    /** Another section still has that name, so its steps stay. */
    readonly stillDeclared: "still-declared";
    /** The song has no section the order could name. */
    readonly noSections: "no-sections";
    /** The order already reads that way. */
    readonly unchanged: "unchanged";
    /**
     * Nothing may be written: the result would not read back as intended, or
     * what was handed over is not a list of steps.
     */
    readonly cannotWrite: "cannot-write";
};
export type StructureRefusalReason = (typeof STRUCTURE_REFUSAL)[keyof typeof STRUCTURE_REFUSAL];
/**
 * The highest repeat a control should offer, and the highest
 * {@link setStructureStepRepeat} raises a step to. A document that already
 * says more keeps it: no other change ever lowers a count to this.
 */
declare const STRUCTURE_REPEAT_MAX = 99;
/** One step of the song order: a part, and how many times in a row it is sung. */
export interface StructureStep {
    /** The section the step plays, as its fence declares it — `Verse 2`. */
    partName: string;
    /** Times in a row, at least 1. The notation writes 1 as no repeat at all. */
    repeat: number;
    /** The section type — `Verse`. */
    header: string;
    /** The section's number as text — `2`, or `''`. */
    indexText: string;
    /** The code the notation writes the type with — `V`. */
    code: string;
}
/**
 * A step as a caller may hand it over: `{ partName, repeat }`, or a step of
 * `parseStructureValue` as it is (its `repeatText` is `2x`).
 */
export interface StructureStepInput {
    partName: string;
    repeat?: number | null;
    repeatText?: string | null;
}
/**
 * What stops a value being read. `wrapped`: lines below the field count as more
 * of the value — it runs over several, or the detail after it lacks its dash or
 * its colon. `separators`: there is something between its codes (spaces,
 * commas). `codes`: it holds text that is no code.
 */
export type StructureProblem = 'wrapped' | 'separators' | 'codes';
export interface StructureRefusal {
    refused: StructureRefusalReason;
    /** The part the refusal is about, when it is about one. */
    partName?: string;
    /** With `unreadable`: what is in the way. */
    problem?: StructureProblem;
    /** With `unreadable`: whether {@link tidyStructure} can repair it. */
    canTidy?: boolean;
    /** With `unreadable`: the field's first line, 1-based. */
    startLine?: number;
    /** With `unreadable`: the last line a repair would replace. */
    endLine?: number;
    /** With `unreadable`: the value as written, wrapped lines joined by a space. */
    value?: string;
}
/** The value a list of steps is written as, and the steps it reads back as. */
export interface StructureFormat {
    value: string;
    steps: StructureStep[];
}
/** A song order the previews show as chips. */
export interface StructureReading {
    /** The field's line, 1-based. */
    startLine: number;
    /** The same line: a value that can be read sits on one line. */
    endLine: number;
    /** The value as written, without the space around it. */
    value: string;
    /**
     * The steps exactly as written, so an index here is the index of a chip. Two
     * equal neighbours a hand-typed value holds (`V1CC`) are still two steps.
     */
    steps: StructureStep[];
    /** Whether the value is spelled the way this module would write it. */
    normalized: boolean;
}
/** A step of the new order that the change formed by joining equal neighbours. */
export interface StructureMerge {
    index: number;
    partName: string;
    repeat: number;
}
/** One document edit: `replaceDocumentLineRange(startLine, endLine, nextLines)`. */
export interface StructureEdit {
    /** First line of the Structure field, 1-based. */
    startLine: number;
    /** Last line to replace: the field's own, or the last one read as its value. */
    endLine: number;
    /**
     * The lines to put there: the field on one line, written as the document
     * writes it, then whatever stood among the replaced lines and is not the
     * order — a comment, another detail.
     */
    nextLines: string[];
    /** The new value. */
    value: string;
    /** The steps the new value reads as. */
    steps: StructureStep[];
    /**
     * Where the step the operation was about is now, in `steps` — after a
     * removal, the step that took its place. `-1` when there is none.
     */
    index: number;
    /** The part sung just before that step, or `''`. */
    follows: string;
    /** The part sung just after that step, or `''`. */
    precedes: string;
    /** Equal neighbours this change brought together; empty when it joined none. */
    merges: StructureMerge[];
    /** Those that were to come once, see {@link StructureStepOptions.isJoinedOnce}. */
    joined?: StructureMerge[];
}
/** {@link removeStructureStep}: the edit, and the step that went. */
export interface StructureStepRemoval extends StructureEdit {
    removed: StructureStep;
}
/** {@link removeStructurePart}, {@link renameStructurePart}: the edit, and how many steps it changed. */
export interface StructurePartEdit extends StructureEdit {
    count: number;
}
/** Where a new part goes, in words a caller can build a sentence from. */
export interface StructurePlacement {
    /** The index the new step takes, or the new card among the song's cards. */
    index: number;
    /** `only` in an empty list; otherwise where it sits relative to `anchor`. */
    position: 'only' | 'before' | 'after';
    /** The part it now precedes or follows, or `''`. */
    anchor: string;
    /** The line of the placement rule that applied. */
    rule: 'only' | 'intro-first' | 'after-previous-number' | 'before-outro' | 'end'
    /** Where somebody said, and not by a rule. */
     | 'chosen';
}
/** {@link findSectionCardPlacement}: where a new card goes, and on which line. */
export interface SectionCardPlacement extends StructurePlacement {
    /**
     * The line the new card goes in front of, 1-based: the opening line of the
     * card it precedes, or the line after the card it follows. `null` when it
     * goes after everything the document holds.
     */
    lineNumber: number | null;
}
/** {@link placeNewStructurePart}: the edit, and where the part went. */
export interface StructurePlacementEdit extends StructureEdit {
    placement: StructurePlacement;
    /** The parts that were put after it, as after the verse before it. */
    answers: string[];
}
export interface StructurePlacementOptions extends StructureStepOptions {
    /** Put what answers the verse before it after the new one as well. */
    isAnswered?: boolean;
}
/** A section of the song, as the order can name it. */
export interface StructureSection {
    partName: string;
    header: string;
    indexText: string;
    /** Its code, or `''` for sheet music, which the order never names. */
    code: string;
    /** 1-based line of the opening fence line. */
    startLine: number;
    /** 1-based line of the closing fence line. */
    endLine: number;
}
/**
 * Where {@link insertStructureStep} puts the step: an index among the steps
 * as written (`0` is the very start; past the end is the end), before or
 * after the step at an index, or after the last step that names a part.
 * Leave it out for the end.
 */
export type StructureInsertPosition = number | {
    before: number;
} | {
    after: number;
} | {
    afterPart: string;
};
export interface StructureStepOptions {
    /**
     * The part the caller believes the step names — what its control showed.
     * When the step names another, the document changed underneath and the
     * operation is refused (`stale`) instead of changing the wrong step.
     */
    expect?: string;
    /**
     * A part that comes twice in a row because something between went away is
     * sung once: `V1CV2C` without `V2` is `V1C`, not `V1Cx2`. Not one that was
     * put beside its like. For moving and removing; `joined` says which.
     */
    isJoinedOnce?: boolean;
}
export interface StructureInsertOptions extends StructureStepOptions {
    /** Times in a row, 1 when left out. */
    repeat?: number;
    /**
     * Set when the section is being added in the same write. Otherwise a part no
     * section declares is refused (`undeclared-part`).
     */
    allowUndeclared?: boolean;
}
export interface StructurePartOptions {
    /**
     * Whether another section still declares the part. Left out, the module
     * reads the fences and takes `markdown` to be the document *before* the
     * section is deleted or renamed: two or more sections of that name mean one
     * will remain.
     */
    declaredElsewhere?: boolean;
    /** As {@link StructureStepOptions.isJoinedOnce}; not for a new name. */
    isJoinedOnce?: boolean;
}
/** Whether a result of this module is a refusal rather than an edit or a reading. */
declare function isStructureRefusal(result: unknown): result is StructureRefusal;
/**
 * A step's repeat as a number: 1 for a bare `C`, 2 for `Cx2`. Takes a step of
 * this module (`repeat`) or one of `parseStructureValue` (`repeatText`), and
 * reads anything that is not a count of at least 1 as 1 — so a spelled-out
 * `x1` is no repeat.
 */
declare function getStructureStepRepeatCount(step: unknown): number;
/**
 * The value a list of steps is written as.
 *
 * Steps in order; neighbours naming the same part become one step with their
 * repeats added up; a repeat of 1 is written as nothing; codes that would read
 * as another code side by side are kept apart (see {@link writeStructureValue}).
 * An empty list — or none — is an empty value. Refused when a step names
 * something the order cannot hold (`unknown-part`, `score`), and when the
 * result would not read back as what was asked or `steps` is not a list at
 * all (`cannot-write`).
 */
declare function formatStructureSteps(steps: readonly StructureStepInput[] | null | undefined): StructureFormat | StructureRefusal;
/**
 * The song order as the previews show it: its steps and the line it sits on.
 *
 * Readable means what the `Config` card shows as chips — one value line that
 * the structure parser accepts; an empty value is readable and has no steps.
 * Otherwise the refusal says why: `no-config`, `no-structure`, or `unreadable`
 * with `problem`, `canTidy`, the field's line range and the value as written.
 */
declare function readStructure(markdown: unknown): StructureReading | StructureRefusal;
/** Every section of the song in document order, `Config` aside. */
declare function listStructureSections(markdown: unknown): StructureSection[];
/**
 * Sing step `index` `repeat` times in a row.
 *
 * Never fewer than once — this does not remove a step, {@link removeStructureStep}
 * does — and never raised above {@link STRUCTURE_REPEAT_MAX}. A count that is
 * already the step's, or that is no number, is `unchanged`.
 */
declare function setStructureStepRepeat(markdown: unknown, index: unknown, repeat: unknown, options?: StructureStepOptions | null): StructureEdit | StructureRefusal;
/** The same, by a difference: `1` for once more, `-1` for once less. */
declare function changeStructureStepRepeat(markdown: unknown, index: unknown, delta: unknown, options?: StructureStepOptions | null): StructureEdit | StructureRefusal;
/**
 * Add a step for `partName`.
 *
 * `position` is an index among the steps as written (`0` puts it at the very
 * start), `{ before: i }` / `{ after: i }` for the step at an index (checked
 * against `options.expect`), `{ afterPart: name }` for after the last step that
 * names a part, or nothing for the end. Beside a step of the same part it is
 * that step sung more times: the result's `merges` says so.
 */
declare function insertStructureStep(markdown: unknown, partName: unknown, position?: StructureInsertPosition | null, options?: StructureInsertOptions | null): StructureEdit | StructureRefusal;
/**
 * Take step `index` out of the order, however many times it was sung.
 *
 * When that leaves its neighbours naming the same part they become one step
 * (`V1 C V1x2` without the Chorus is `V1x3`). `index` in the result is the
 * step now in its place — the next one, the last one after the final step
 * went, -1 in an order left empty.
 */
declare function removeStructureStep(markdown: unknown, index: unknown, options?: StructureStepOptions | null): StructureStepRemoval | StructureRefusal;
/**
 * Move step `from` so that it is step `to` — `from - 1` is one earlier,
 * `from + 1` one later; a target past either end is that end.
 *
 * Landing beside a step of the same part joins the two, and so can the two
 * steps it leaves behind: `merges` lists what was joined, `index` is where the
 * moved step is now. Moving a step onto its own place is `unchanged`.
 */
declare function moveStructureStep(markdown: unknown, from: unknown, to: unknown, options?: StructureStepOptions | null): StructureEdit | StructureRefusal;
/**
 * Take every step that names `partName` out of the order — its section is
 * being deleted, or left out of the song.
 *
 * Not when another section still declares the name (`still-declared`): with
 * two `Verse 1` in a song, deleting one leaves the other to be sung, and its
 * steps are not this delete's to take. `markdown` is the document before the
 * section goes; see {@link StructurePartOptions.declaredElsewhere}.
 */
declare function removeStructurePart(markdown: unknown, partName: unknown, options?: StructurePartOptions | null): StructurePartEdit | StructureRefusal;
/**
 * Call the part `nextPartName` in every step that names `partName`, repeats
 * kept — its section is being renamed.
 *
 * A part renamed into sheet music has no code to be called by, so its steps
 * go. The same guard as {@link removeStructurePart}: while another section
 * still declares the old name the steps stay with it (`still-declared`).
 */
declare function renameStructurePart(markdown: unknown, partName: unknown, nextPartName: unknown, options?: StructurePartOptions | null): StructurePartEdit | StructureRefusal;
/**
 * Where a part the order does not name yet belongs in it, by the rule above.
 *
 * `steps` is any ordered list of part names, the steps of a reading say.
 * Whether it already names the part is the caller's question, not this one's.
 */
declare function findStructurePlacement(steps: readonly {
    partName: string;
}[], partName: unknown): StructurePlacement | StructureRefusal;
/**
 * Where the card of a new section goes among the cards of the song: the same
 * rule, so that Verse 3 is found below Verse 2 on the page as it is after it
 * in the order. Sheet music, which has a card though it is never a step, goes
 * after the score before it, else last.
 */
declare function findSectionCardPlacement(markdown: unknown, partName: unknown): SectionCardPlacement | StructureRefusal;
/**
 * The parts {@link placeNewStructurePart} puts after `partName` if it is asked
 * to, by name: `[]` where nothing answers the verse before it, and for
 * anything it would not place.
 */
declare function listNewPartAnswers(markdown: unknown, partName: unknown): string[];
/**
 * Put a part the order does not name yet where it belongs — a section was just
 * added, or a card says it is not in the song order.
 *
 * An Intro goes first, Verse 3 after the last Verse 2 and the chorus that
 * answers it, anything else before the Outro that ends the song, else last. With
 * a `position` it goes there instead ({@link insertStructureStep}). With
 * `isAnswered` that chorus comes after Verse 3 as well. `placement`
 * in the result says where it went (`Verse 3` `after` `Verse 2`). Refused, and
 * nothing changes, for sheet music (`score`), a part the order already names
 * (`already-in-order`) and an order that cannot be read (`unreadable`).
 */
declare function placeNewStructurePart(markdown: unknown, partName: unknown, position?: {
    before: number;
} | {
    after: number;
} | null, options?: StructurePlacementOptions | null): StructurePlacementEdit | StructureRefusal;
/**
 * The order that sings every section of the song once, as the document has
 * them: sheet music left out, a name two sections share counted once.
 * `no-sections` when the song has nothing to sing.
 *
 * For a document that has no Structure line to rebuild — a `Config` being
 * written for the first time — this is the value to give it.
 */
declare function deriveStructureFromSections(markdown: unknown): StructureFormat | StructureRefusal;
/**
 * Replace the order — readable or not, on one line or several — with every
 * section of the song once, in document order
 * ({@link deriveStructureFromSections}). The way out of a value nothing else
 * here will touch.
 *
 * Only the order goes. Text below the field that is no codes stays as a
 * comment, and a detail the value ran into becomes a field of its own.
 */
declare function rebuildStructureFromSections(markdown: unknown): StructureEdit | StructureRefusal;
/**
 * Rewrite the value the way the notation spells it, when the only things wrong
 * with it are between its codes: spaces, commas, dashes, a value wrapped onto
 * a second line. Equal neighbours become a repeat on the way (`C C` is `Cx2`),
 * and a detail the value ran into gets the dash or the colon it lacks.
 *
 * This is a repair offered by the preview, not a looser notation: the parser
 * still rejects the value as it stands. A value holding anything that is not a
 * code is refused (`unreadable`, `canTidy: false`); one already spelled this
 * way is `unchanged`.
 */
declare function tidyStructure(markdown: unknown): StructureEdit | StructureRefusal;
/**
 * Replace the whole order with `steps`, whatever the field holds now — for a
 * caller that has worked out an order of its own. The steps go through
 * {@link formatStructureSteps} like every other write, and what is not the
 * order stays as it does in {@link rebuildStructureFromSections}. An empty
 * list empties the order; it has to be a list, so that a missing argument
 * never does.
 */
declare function setStructureSteps(markdown: unknown, steps: readonly StructureStepInput[]): StructureEdit | StructureRefusal;
export { STRUCTURE_REFUSAL, STRUCTURE_REPEAT_MAX, changeStructureStepRepeat, deriveStructureFromSections, findSectionCardPlacement, findStructurePlacement, formatStructureSteps, getStructureStepRepeatCount, insertStructureStep, isStructureRefusal, listNewPartAnswers, listStructureSections, moveStructureStep, placeNewStructurePart, readStructure, rebuildStructureFromSections, removeStructurePart, removeStructureStep, renameStructurePart, setStructureStepRepeat, setStructureSteps, tidyStructure, };
