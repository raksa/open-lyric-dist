import { type StructurePlacement } from '../../domain/structure-edit.js';
/**
 * What is wrong in a song, for somebody who never sees its notation.
 *
 * The checker (`document/validation.ts`) speaks to whoever types the text:
 * "Unclosed chord annotation". Here each of its findings becomes a sentence
 * about the song and what can be done about it — a change to write, or the
 * editor to open. A finding that has no sentence of its own is shown as the
 * checker words it.
 *
 * Pure: the text goes in, notes come out. `preview-problems.ts` puts them on
 * the cards and runs their buttons.
 */
/** Also said by the form for a link (config-popups.ts). */
declare const NOT_A_LINK_MESSAGE = "This is not a link. A link starts with https://.";
interface ProblemEdit {
    startLine: number;
    endLine: number;
    nextLines: string[];
    /** Where in the song order it puts a part. */
    placement?: StructurePlacement;
}
interface ProblemAction {
    label: string;
    /** What it writes … */
    edit?: ProblemEdit;
    /** … and what it opens, after that. */
    open?: 'line' | 'detail' | 'name' | 'delete' | 'part' | 'score';
    /** The song detail or the part to open. */
    target?: string;
}
interface ProblemNote {
    text: string;
    actions: ProblemAction[];
    /** Worth knowing, but nothing is wrong. */
    isHint?: boolean;
    /** The line it is about, counted from 1, and the words in it. */
    line: number;
    start: number;
    end: number;
    /** The first line of its section; 0 when it is about the whole song. */
    section: number;
    /** What the checker would write in place of the words. */
    fix: string | null;
}
interface Block {
    info: string;
    start: number;
    end: number;
    header: string;
}
/** The first heading of the text around the cards: most likely the title. */
declare function readHeading(lines: string[], blocks: Block[]): string;
/** Every problem of the song, in the order of its lines. */
declare function listProblemNotes(markdown: string): ProblemNote[];
/** Everything the checker can put right by itself, as one edit. */
declare function buildFixAllEdit(markdown: string, notes: ProblemNote[]): ProblemEdit | null;
/**
 * The parts the song order leaves out, which are on no slide. A song may have
 * them so; it is also what a tap too many on − makes. Notes and sheet music
 * have their place outside the order, and one that cannot be read is told of
 * as a problem.
 */
declare function listOrderHints(markdown: string): ProblemNote[];
export { NOT_A_LINK_MESSAGE, buildFixAllEdit, listOrderHints, listProblemNotes, readHeading, };
export type { ProblemAction, ProblemEdit, ProblemNote };
