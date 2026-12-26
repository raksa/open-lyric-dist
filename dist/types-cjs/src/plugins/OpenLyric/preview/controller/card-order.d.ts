import { type StructureEdit } from '../../domain/structure-edit.js';
/**
 * The sections of a song follow its song order.
 *
 * In most songs they stand as they are first sung, and the page reads like the
 * finished song. A change of the order keeps it so: a part that is moved takes
 * its section along, in the same edit, and a new one stands where it is sung.
 * Where the sections stand in another order somebody wanted that, and none is
 * moved.
 */
/** Line numbers, each with the lines to put there: none when it is to go. */
type LineChanges = Map<number, readonly string[]>;
type Steps = readonly {
    partName: string;
}[];
/** Beside which line a new section goes. */
interface CardPlace {
    lineNumber: number;
    side: 'before' | 'after';
}
/**
 * The one document edit that changes several lines: their whole range, with
 * every line between them written back unchanged.
 *
 * One range rather than several writes is the whole point — one user action
 * stays one undo step, and the song can never be left half-changed.
 */
declare function buildLineRangeEdit(lines: readonly string[], changes: LineChanges): {
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
};
/**
 * An edit as changes of single lines, for others to join it. One that replaces
 * no line ends before it starts: it goes after that line.
 */
declare function toLineChanges(lines: readonly string[], { startLineNumber, endLineNumber, nextLines, }: {
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
}): LineChanges;
/** A change of the song order, with the sections that go along. */
declare function buildOrderEdit(markdown: string, edit: StructureEdit): {
    startLineNumber: number;
    endLineNumber: number;
    nextLines: string[];
};
/**
 * Where the section of a part goes that is new in the order: `steps` have it
 * already. `null` is the end of the song.
 */
declare function findNewCardPlace(markdown: string, partName: string, steps: Steps): CardPlace | null;
export { buildLineRangeEdit, buildOrderEdit, findNewCardPlace, toLineChanges };
export type { LineChanges };
