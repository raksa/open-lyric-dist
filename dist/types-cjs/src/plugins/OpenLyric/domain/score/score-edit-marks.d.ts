import { type ScoreSpan, type ScoreSpanEnds } from './score-spans.js';
import { type ScoreEdit, type ScoreMeantNotes, type ScoreNoteTarget } from './score-edit.js';
import { type ScoreToken } from './score-lexer.js';
import { type ScorePitch } from './score-pitch.js';
import { type ScoreEvent, type ScoreWalk, type ScoreEventNote } from './score-walk.js';
/**
 * Edits of what a note carries and how notes hang together: its accidental,
 * the notes struck with it, ties, slurs, tuplets, the signs over it and the
 * chord or the words written above it.
 */
export interface Located {
    token: ScoreToken;
    index: number;
}
interface Attachments {
    /** What is written in front of the event and belongs to it, grace notes left out. */
    leading: Located[];
    /** What follows it and belongs to it: a tie, the end of a slur, a `>`. */
    trailing: Located[];
    /** Where a sign for the note goes: before it, and before its grace notes. */
    markColumn: number;
}
/**
 * The one name of a sign, whichever of the ways it is written: `T`, `!tr!` and
 * `+trill+` are a `trill`. `macros` are the letters the score gives a meaning
 * of its own.
 */
export declare function readScoreSignName(written: string, macros?: ReadonlyMap<string, string>): string;
/** What is written with an event, token by token, and where a sign for it goes. */
export declare function readScoreAttachments(walk: ScoreWalk, event: ScoreEvent): Attachments;
export declare const endOf: ({ start, text }: ScoreToken) => number;
/** Whether all of the chosen notes have an accidental: a click takes it away then. */
export declare const hasScoreAccidental: (walk: ScoreWalk, targets: readonly ScoreNoteTarget[], alteration: number) => boolean;
/**
 * Give notes an accidental: a sharp, a flat, a natural (0), a double one or a
 * quarter tone. Notes that sound so already, by the key or by an accidental
 * before them, get it written out, to remind of it. Asked again of notes that
 * all have it, it takes it away: one that only reminded, by itself; else the
 * notes are what the key says again.
 */
export declare function setScoreAccidentals(walk: ScoreWalk, targets: readonly ScoreNoteTarget[], alteration: number): ScoreEdit;
/** Another note, and the event it is struck together with. */
export interface ScoreAddedNote {
    at: number;
    pitch: ScorePitch;
}
/**
 * Strike another note together with each of some; a rest becomes the note, and
 * a rest of several bars has it in the first of them. A note that is there
 * already is not written twice. With `isWhole`, one that is held on — over a
 * bar line, say — gets it all along.
 */
export declare function addScoreChordNotes(walk: ScoreWalk, added: readonly ScoreAddedNote[], { isWhole }?: {
    isWhole?: boolean | undefined;
}): ScoreEdit;
/** Strike another note together with the one at `at`. */
export declare const addScoreChordNote: (walk: ScoreWalk, at: number, pitch: ScorePitch) => ScoreEdit;
/**
 * Strike another note together with each of the chosen ones, so many steps of
 * the staff above it, or below: 2 is a third. Of notes struck together the
 * outer one counts, and what the key has at that step is written. With
 * `isWhole`, notes that are held on get it all along.
 */
export declare function addScoreInterval(walk: ScoreWalk, targets: readonly ScoreNoteTarget[], steps: number, { isWhole }?: {
    isWhole?: boolean | undefined;
}): ScoreEdit;
/**
 * Take one note out of those struck together; the last one leaves a rest. With
 * `isWhole`, one that is held on goes all along.
 */
export declare function removeScoreChordNote(walk: ScoreWalk, at: number, note: number, { isWhole }?: {
    isWhole?: boolean | undefined;
}): ScoreEdit;
/** The ties a press of the button takes away, by the events they are between. */
export declare const findScoreTiesAt: (walk: ScoreWalk, targets: readonly number[], only?: ScoreMeantNotes) => ScoreSpanEnds[];
/**
 * Tie notes to the ones that follow them, or untie them: where any of the
 * chosen notes is tied, the ties go. A tie is written for the pitches the next
 * notes take up, and for no other; one note alone that they do not take up is
 * tied to the note before it. Of notes struck together, `only` some may be
 * meant.
 */
export declare function toggleScoreTie(walk: ScoreWalk, targets: readonly number[], only?: ScoreMeantNotes): ScoreEdit;
/** Where a slur ends at a note: behind its tie, which belongs to the note. */
export declare const findScoreSlurEndColumn: ({ lines }: ScoreWalk, { line, tieToken, coreLastToken, coreEnd }: ScoreEvent) => number;
/** Whether a slur is drawn from one note to another. */
export declare const isScoreSlurred: (walk: ScoreWalk, from: number, to: number) => boolean;
/**
 * Draw a slur from one note to another, or take away the one that is drawn
 * between the two.
 */
export declare function toggleScoreSlur(walk: ScoreWalk, from: number, to: number): ScoreEdit;
/** Whether the ties and slurs that begin at the chosen notes are dotted, all of them. */
export declare function areScoreCurvesDotted(walk: ScoreWalk, targets: readonly number[]): boolean;
/**
 * Dot the ties and slurs that begin at the chosen notes, `A.-A` and `.(AB)`:
 * how an editor marks what the composer did not write. Where all of them are
 * dotted, draw them through again. A tie to be dotted joins two single notes
 * with nothing written between them.
 */
export declare function toggleScoreDottedCurves(walk: ScoreWalk, targets: readonly number[]): ScoreEdit;
/** Whether the chosen notes have a tie: of notes struck together, `only` those meant. */
export declare const isScoreNoteTied: (walk: ScoreWalk, targets: readonly number[], only?: ScoreMeantNotes) => boolean;
/** A sign over or under a note: an articulation, an ornament, a dynamic. */
export interface ScoreMark {
    /** As it is written: `!fermata!`, or `.` for a staccato dot. */
    text: string;
    /** Other ways the same sign is written. */
    aliases?: readonly string[];
    /** The signs it takes the place of: a dynamic, of every other dynamic. */
    replaces?: readonly string[];
}
/** The signs in front of one of the notes struck together, inside the brackets. */
export declare function readNoteSigns(walk: ScoreWalk, event: ScoreEvent, note: ScoreEventNote): Located[];
/**
 * Which of the chosen notes a sign is for: each of them — but a dynamic only
 * the first in each voice, from where it holds. Of notes that begin together
 * it is the one in the first part of the bar; a rest where no note is chosen.
 */
export declare function findScoreMarkPlaces(walk: ScoreWalk, targets: readonly number[], { text }: ScoreMark): readonly number[];
/**
 * Whether all that is chosen has a sign, of what can have it: a click takes it
 * away then. Of a dynamic, whether it stands at the first of the notes; of a
 * head, whether that is how they are drawn, by a sign of their own or by the
 * voice they are in.
 */
export declare function hasScoreMark(walk: ScoreWalk, targets: readonly number[], mark: ScoreMark, only?: ScoreMeantNotes): boolean;
/**
 * Put a sign on notes, rests or bar lines, or take it off: off where every
 * one of them has it, on for those that lack it otherwise. A sign that says
 * how a note is played goes on the notes among them, and a dynamic on the first
 * of them in each voice, from where it holds. A finger or the shape of a head
 * is for `only` those of the notes struck together that are meant.
 */
export declare function toggleScoreMark(walk: ScoreWalk, targets: readonly number[], mark: ScoreMark, only?: ScoreMeantNotes): ScoreEdit;
/** Take slurs, hairpins or glissandi away, both halves of each. */
export declare function removeScoreSpans(walk: ScoreWalk, spans: readonly ScoreSpan[]): ScoreEdit;
/**
 * Where one half of a hairpin or a glissando is written at an event. Where one
 * ends and the next begins, the end comes first.
 */
export declare function findScoreSpanColumn(walk: ScoreWalk, event: ScoreEvent, isStart: boolean): number;
/**
 * A sign that runs from one note to another, a hairpin or a glissando: `open`
 * on the first, `close` on the last. Asked again of the same two, it goes. A
 * hairpin can end at a rest, and at the bar line behind its last note.
 *
 * One hairpin is drawn at a time. Another of its kind over some of the same
 * notes makes room, and one of the other kind keeps what it has before and
 * after them. Two of a kind that meet are one, unless a dynamic parts them.
 */
export declare function toggleScoreSpan(walk: ScoreWalk, from: number, to: number, open: ScoreMark, close: ScoreMark): ScoreEdit;
/** Where a text stands by its note: above, below, left, right. */
export type ScoreTextPlace = '^' | '_' | '<' | '>';
/**
 * A text as it is written between quotes. A quote would end it and a `%` begin
 * a comment, so both get a backslash; a backslash itself cannot be written.
 */
export declare const escapeScoreText: (text: string) => string;
/** A text as it reads, from between its quotes: accents are letters. */
export declare const unescapeScoreText: (text?: string) => string;
/** A line of a text by a note as it is written: a `;` in it begins no other. */
export declare const writeScoreTextLine: (line: string) => string;
/** A text by a note as it is written, from its first line that says something. */
export declare function writeScoreTextLines(text: string): string;
/** A line of a text by a note, as it reads. */
export declare const readScoreTextLine: (written?: string) => string;
/**
 * Write a chord symbol over a note or a rest; no text takes it away. One that
 * stands at a bar line is changed there, but none is begun. A `;` begins no line
 * but in a symbol that has several already: there it reads as what parts them.
 */
export declare function setScoreChordSymbol(walk: ScoreWalk, at: number, text: string): ScoreEdit;
/**
 * Write a text by a note, a rest or a bar line, of as many lines as it has; no
 * text takes it away.
 */
export declare function setScoreText(walk: ScoreWalk, at: number, place: ScoreTextPlace, text: string): ScoreEdit;
/**
 * Take away the texts on one side of all that is chosen — or its chord
 * symbols, where no side is asked for.
 */
export declare function clearScoreTexts(walk: ScoreWalk, targets: readonly number[], place: ScoreTextPlace | ''): ScoreEdit;
/** What a note carries, for the controls that show and change it. */
export interface ScoreEventMarks {
    /** The chord symbol over it, or empty; of several lines, with a `;` between. */
    chord: string;
    /** The texts by it, by where they stand; of several lines, some have more. */
    texts: Partial<Record<ScoreTextPlace, string>>;
    /**
     * Every sign on it, as written: `+trill+` as `!trill!`, and a letter as what
     * the score's `U:` line says of it. Of notes struck together, those that
     * each one has that is asked for.
     */
    marks: string[];
    isTied: boolean;
    /** Whether a slur begins, or ends, at it. */
    opensSlur: boolean;
    closesSlur: boolean;
}
export declare function readScoreEventMarks(walk: ScoreWalk, at: number, only?: ScoreMeantNotes): ScoreEventMarks;
export {};
