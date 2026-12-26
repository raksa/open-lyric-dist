/**
 * How the voices of a score stand on its staves, and what holds one staff to
 * the next: what a `%%score` line says.
 *
 *     %%score [S | (A T) | B] {RH | LH}
 *
 * A name is a voice. `( )` puts voices on one staff, `{ }` draws a brace in
 * front of the staves it holds and `[ ]` a bracket, and `|` runs the bar lines
 * on from one staff to the next. `%%staves` says the same the other way round:
 * the bar lines run on but where a `|` stands.
 *
 * Read, every staff says for itself what it has in common with the staff above
 * it. The engraver knows no brace inside a brace and no bracket inside a
 * bracket, so a group is nothing but a run of staves held that way: there is
 * no state that cannot be written, and no edit has to look after signs that
 * open and close.
 */
/** The signs in front of staves: the curly one and the straight one. */
export type ScoreStaffSign = 'brace' | 'bracket';
/** What a staff can have in common with the one above it. */
export type ScoreStaffTie = 'bars' | ScoreStaffSign;
export interface ScoreStaff {
    /** The voices on it; the first one is written stems up. */
    voices: string[];
    /** `|`: the bar lines run on from the staff above. */
    bars: boolean;
    /** One brace holds it and the staff above. */
    brace: boolean;
    /** One bracket holds it and the staff above. */
    bracket: boolean;
    /** The signs in front of this staff alone: `[Flute] RH LH`. */
    own: ScoreStaffSign[];
    /**
     * `*M`: its voice moves between the staves around it. The engraver knows no
     * such voice, and gives it the staff it has here.
     */
    floats: boolean;
}
/** The staves one sign stands in front of: the first and the last of them. */
export interface ScoreStaffRun {
    sign: ScoreStaffSign;
    from: number;
    to: number;
}
/** Something in the line the engraver leaves out, or reads as another thing. */
export interface ScoreStavesProblem {
    kind: 'nested' | 'stray' | 'unclosed' | 'unknown' | 'twice';
    /** 0-based columns; `end` is exclusive. */
    start: number;
    end: number;
}
export interface ScoreStavesLine {
    indent: string;
    word: 'score' | 'staves';
    staves: ScoreStaff[];
    /** The `% …` it ends with, with the blanks in front of it. */
    comment: string;
    problems: ScoreStavesProblem[];
}
/** A staff that stands by itself. */
export declare function createScoreStaff(voices: string[]): ScoreStaff;
/** Whether a voice can be named in the line: `RH-1` cannot. */
export declare function isScoreVoiceNameable(id: string): boolean;
/**
 * The staves a `%%score` line names, the way the engraver reads them: signs
 * that open or close nothing are passed over, a group without an end runs to
 * the last staff, and a voice keeps the first place it is given.
 */
export declare function parseScoreStaves(text: string, word?: ScoreStavesLine['word']): Pick<ScoreStavesLine, 'staves' | 'problems'>;
/** Read a line of a score; `null` for any line but `%%score` and `%%staves`. */
export declare function parseScoreStavesLine(text: string): ScoreStavesLine | null;
/** The groups a sign makes, top to bottom. */
export declare function findScoreStaffRuns(staves: readonly ScoreStaff[], sign: ScoreStaffSign): ScoreStaffRun[];
/**
 * The staves as the line says them: `[S | (A T)] {RH LH}`.
 *
 * For the engraver, a sign in front of one staff alone holds a voice nobody
 * wrote as well: without it, the staff is drawn into the last group before it
 * that has the same sign. A voice without music is never drawn.
 */
export declare function formatScoreStaves(staves: readonly ScoreStaff[], { word, isForEngraver, }?: {
    word?: ScoreStavesLine['word'];
    isForEngraver?: boolean;
}): string;
/** The whole line again. */
export declare function formatScoreStavesLine({ indent, word, staves, comment, }: Partial<ScoreStavesLine> & Pick<ScoreStavesLine, 'staves'>): string;
/** Whether staves are held together that way, each to the next. */
export declare function areScoreStavesTied(staves: readonly ScoreStaff[], tie: ScoreStaffTie, from: number, to: number): boolean;
/**
 * Hold staves together, or part them: `from` and `to` are the first and the
 * last of them. Groups grow, fall in two and grow together by themselves.
 */
export declare function tieScoreStaves(staves: readonly ScoreStaff[], tie: ScoreStaffTie, from: number, to: number, isTied: boolean): ScoreStaff[];
/** The staff a voice stands on; -1 for a voice that is not named. */
export declare const findScoreStaff: (staves: readonly ScoreStaff[], voice: string) => number;
/** Take a voice out, and its staff with the last voice on it. */
export declare function removeScoreStaffVoice(staves: readonly ScoreStaff[], voice: string): ScoreStaff[];
/**
 * Add a voice on a staff of its own, below the others and in no group of
 * theirs. The bar lines run on to it where they run through every staff, with
 * no group they could belong to.
 */
export declare function addScoreStaffVoice(staves: readonly ScoreStaff[], voice: string): ScoreStaff[];
/**
 * Put a voice that has a staff of its own on another staff above it. The staff
 * below keeps its bar lines as they are: what they run on to is the same
 * voice.
 */
export declare function shareScoreStaff(staves: readonly ScoreStaff[], voice: string, above: number): ScoreStaff[];
/**
 * Give a voice that shares a staff one of its own again, above the others for
 * the first of them and below if not, in the groups the staff is in.
 */
export declare function splitScoreStaff(staves: readonly ScoreStaff[], voice: string): ScoreStaff[];
/**
 * Move a staff past the next one, up (-1) or down (1). Inside a group it
 * changes places with its neighbour there, which may be a group itself; at the
 * edge of its group, the whole group moves on. Every group keeps its voices.
 * `null` where nothing is left to move past.
 */
export declare function moveScoreStaff(staves: readonly ScoreStaff[], at: number, step: -1 | 1, isDrawn?: (staff: ScoreStaff) => boolean): ScoreStaff[] | null;
/**
 * Move a voice up or down: past the voice it shares its staff with, else its
 * staff with everything on it.
 */
export declare function moveScoreStaffVoice(staves: readonly ScoreStaff[], voice: string, step: -1 | 1, isDrawn?: (staff: ScoreStaff) => boolean): ScoreStaff[] | null;
