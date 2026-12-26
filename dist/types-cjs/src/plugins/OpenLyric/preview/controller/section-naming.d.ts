import { type OrderPlace } from './order-places.js';
interface SectionTypeOption {
    header: string;
    allowsNumbering: boolean;
    allowsDuplicates: boolean;
    description: string;
}
/**
 * Every section type the language defines, the usual ones first.
 *
 * `Config` is excluded: it is metadata, it is required, and exactly one of it
 * may exist — none of which the "add a section" gesture means.
 */
declare function getSectionTypeOptions(): SectionTypeOption[];
/** The part names the document already declares — `Config` aside. */
declare function collectDeclaredSectionPartNames(markdown: any): Set<string>;
/**
 * The number a new section is offered.
 *
 * The first of its kind has none (`Chorus`: most songs have one), except a
 * verse, which is `Verse 1`. After that it is the lowest one that is free, and
 * a section without a number counts as the first: `Chorus`, then `Chorus 2`.
 */
declare function getNextFreeSectionIndexText(declaredPartNames: any, header: any, option: any): string;
/**
 * The document edit that adds an empty section.
 *
 * It lands after the last fence in the document rather than at the click's own
 * position: a song grows at the end, and inserting under `Config` would build
 * every song backwards. A new score is listed in `Score Notation` too, or the
 * lyric view would not show it. With `inSongOrder` the same edit puts the part
 * where it belongs in `Structure`, or beside the step at `beside`, and the
 * section where that is sung, or below line `afterLine`: an Intro is no use
 * below the last verse. `placement` says where: a verse nobody sings is not what
 * "add a verse" means. `words` are the lines of the section, if it has any yet.
 * Returns `null` when the name is not one the parser accepts, so a picker that
 * somehow produced nonsense writes nothing.
 */
declare function buildSectionInsertion(markdown: any, partName: any, { inSongOrder, beside, isAnswered, afterLine, words, }?: {
    inSongOrder?: boolean;
    beside?: OrderPlace | null;
    isAnswered?: boolean;
    afterLine?: number;
    words?: readonly string[];
}): {
    placement?: {
        answers: string[];
        index: number;
        position: "only" | "before" | "after";
        anchor: string;
        rule: "only" | "intro-first" | "after-previous-number" | "before-outro" | "end" | "chosen";
    } | undefined;
    partName: any;
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
} | null;
/**
 * "It comes after Chorus": where the new section went in the order that
 * `markdown` had before. Of a chorus that is sung more than once it says which.
 */
declare function describeAddition(partName: any, placement: any, markdown?: string): {
    template: string;
    args: any[];
    also: {
        template: string;
        args: string[];
    }[];
};
/**
 * Before how many steps of the song order a new part belongs by its name: a
 * note after all of them, which is below the song. `-1` for what has no place
 * there, such as sheet music.
 */
declare function findUsualPlace(markdown: string, partName: string): number;
/**
 * The fence's opening line as it should read once renamed, or `null`.
 *
 * `expectedPartName` is the name the control was rendered with; the line is
 * refused when it no longer declares it, so markup a re-render left behind
 * renames nothing. The indentation and the ```` ```ol: ```` prefix the document
 * already had are always preserved — a rename can only ever replace the header
 * info.
 */
declare function buildRenamedFenceHeaderLine(sourceLine: any, expectedPartName: any, nextPartName: any): string | null;
/**
 * Where the `Config` fence declares `fieldName`, if it declares it on one line.
 * A value continued onto a second line is left alone rather than
 * half-rewritten.
 */
declare function findConfigFieldLine(markdown: string, fieldName: string): {
    lineNumber: number;
    prefix: string;
    separator: string;
    valueText: string;
} | null;
/**
 * The line that a field new to the `Config` goes in front of: the first field
 * that comes after it in the canonical order, or the end of the fence. `null`
 * when the field is there already, or there is no `Config`.
 */
declare function findNewConfigFieldLineNumber(markdown: string, fieldName: string): number | null;
/**
 * The one document edit a rename is: the fence's opening line, plus the
 * `- Structure:` and `- Score Notation:` lines when they name the part.
 */
declare function buildSectionRenameEdit(markdown: any, headerLineNumber: any, partName: any, nextPartName: any): {
    joined?: import("../../domain/structure-edit.js").StructureMerge[] | undefined;
    structureStepCount: number;
    merges: import("../../domain/structure-edit.js").StructureMerge[];
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
} | null;
/** How many `- Structure:` steps name `partName` right now. */
declare function countStructureStepsForPart(markdown: any, partName: any): number;
/**
 * The one document edit a delete is: the fence's whole source range, one blank
 * line beside it, and the `- Structure:` and `- Score Notation:` lines when
 * they name the part.
 *
 * Refuses (`null`) when the range no longer opens and closes this fence, so a
 * control left behind by stale markup deletes nothing.
 */
declare function buildSectionDeleteEdit(markdown: any, fenceStartLineNumber: any, fenceEndLineNumber: any, partName: any, isJoinedOnce?: boolean): {
    joined?: import("../../domain/structure-edit.js").StructureMerge[] | undefined;
    structureStepCount: number;
    merges: import("../../domain/structure-edit.js").StructureMerge[];
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
} | null;
/**
 * What the confirmation says besides its question, where that is more than one
 * would think: that a part goes wherever it is sung is said if that is more
 * than one place. `''` for nothing.
 */
declare function describeSectionDeletion(structureStepCount: any, { isInScoreNotation, stays }?: {
    isInScoreNotation?: boolean | undefined;
    stays?: string | undefined;
}): string;
declare function applyPreviewControllerSectionNamingMethods(PreviewControllerClass: any): void;
export { applyPreviewControllerSectionNamingMethods, buildRenamedFenceHeaderLine, buildSectionDeleteEdit, buildSectionInsertion, buildSectionRenameEdit, collectDeclaredSectionPartNames, countStructureStepsForPart, describeAddition, findUsualPlace, describeSectionDeletion, findConfigFieldLine, findNewConfigFieldLineNumber, getNextFreeSectionIndexText, getSectionTypeOptions, };
