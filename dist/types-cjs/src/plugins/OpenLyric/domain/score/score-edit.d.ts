import { type ScoreToken } from './score-lexer.js';
import { type ScoreRowEvent } from './score-lyrics.js';
import { type ScorePitch } from './score-pitch.js';
import { type ScoreHeldNote } from './score-spans.js';
import { type Fraction, type ScoreMeter } from './score-time.js';
import { type ScoreBar, type ScoreEvent, type ScoreEventNote, type ScoreWalk } from './score-walk.js';
/**
 * Edits of a score, each a function from its lines to its lines. The text is
 * the only model: an edit changes the tokens it concerns and leaves every
 * other character as it was.
 *
 * Three things hold for all of them. A bar keeps its length: a note written
 * over others takes their time, and what it leaves becomes rests. A note the
 * edit does not touch keeps its sound: where an accidental comes or goes, the
 * notes after it in the bar are spelt out. And the words stay under their
 * notes: a `w:` line is written again where a note of its row came or went.
 *
 * Notes that are written get their beams as well: one shorter than a quarter
 * note goes under a beam with the notes of its beat (`score-beams.ts`).
 */
/** A place in the body of a score: a 0-based line and column. */
export interface ScorePlace {
    line: number;
    column: number;
}
export interface ScoreEditDone {
    lines: string[];
    /** Where the notes the edit is about are written now. */
    select: ScorePlace[];
    /** Note entry: where the next note goes; `null` after the last one. */
    cursor?: ScorePlace | null;
}
export interface ScoreEditRefused {
    /** Why not, for the person editing. */
    refused: string;
    /** What is in the way, where it is written: to be shown to them. */
    select?: ScorePlace[];
}
export type ScoreEdit = ScoreEditDone | ScoreEditRefused;
export declare function isScoreEditRefused(edit: ScoreEdit): edit is ScoreEditRefused;
/** An edit after which all stays selected that was: the rests, too. */
export declare const keepScoreSelection: (edit: ScoreEdit) => ScoreEdit;
export declare const SCORE_EDIT_REFUSALS: {
    readonly noRestSign: "Select a rest of several bars first.";
    readonly noRestBar: "Select an empty bar, or a rest of several bars, first.";
    readonly noGather: "Bars of rest become one sign where every voice rests in two of them or more, in the time the score begins in, with nothing written at them.";
    readonly noFewerBars: "Another voice has notes in the bars that would go. Delete those bars instead.";
    readonly noHigher: "That is higher than the highest note there is.";
    readonly noLower: "That is lower than the lowest note there is.";
    readonly noNote: "Select a note to change its pitch.";
    readonly noClear: "Only a note can be cleared. A rest keeps the bar its length. To make the bar shorter, use Take time out.";
    readonly noErase: "There is no note before this place to take back.";
    readonly noSelection: "Nothing is selected. Choose what to take away first.";
    readonly noHold: "There is no note before this place to hold. Write a note first, then tie it on.";
    readonly noPlace: "Choose a note or a rest first.";
    readonly noRepeat: "Select the notes to repeat first.";
    readonly noClip: "Copy some notes first.";
    readonly noClipChords: "What was copied has no chord symbol. Copy notes with chord symbols over them first.";
    readonly noCopy: "Select what to copy first: notes, a word, a chord symbol or a sign.";
    readonly noVoicesBelow: "The notes are of more voices than there are from this one down. Choose a note of a higher voice.";
    readonly locked: "This bar holds notation the score editor cannot time. Put right the problems it lists, or change the bar in Source.";
    readonly blocked: "The note would run into notation the score editor cannot time. Put right the problems it lists, or change that bar in Source.";
    readonly noLength: "A note of that length cannot be written here.";
    readonly noResize: "This note shares its time with one across a bar line, or in another line of music. Join the bars, or the lines, first.";
    readonly noTie: "A tie joins two notes of the same pitch. Write the same note after this one first.";
    readonly noSlur: "A slur joins two notes or more. Select the first and the last one.";
    readonly noSlurs: "No slur begins and ends at the selected notes. Select all the notes it goes over.";
    readonly crossedSlurs: "This slur would cross another one, and slurs cannot cross. Let it begin or end where the other one does, or take that one away first.";
    readonly noHairpin: "A crescendo or a diminuendo goes from one note to a later one. Select a note, or the first and the last one.";
    readonly noHairpinEnd: "Nothing comes after this note for a crescendo or a diminuendo to end at. End its bar with a bar line first.";
    readonly noSpanEnd: "There is no other note on that side for it to reach.";
    readonly shortestSpan: "It cannot be shorter than this. Delete takes it away.";
    readonly spanInTheWay: "Another one is there already. Make that one shorter first, or take it away.";
    readonly noGlissando: "A glissando slides from one note to another. Select the first and the last one.";
    readonly noCurve: "Choose a note that a slur begins at, or a tie to a single note with nothing written between the two.";
    readonly noTuplet: "A note of this length cannot be divided that way.";
    readonly noTupletCount: "Write how many notes the tuplet has, such as 5.";
    readonly noInnerTuplet: "A tuplet cannot stand inside another one. Take this one away first with Back to one note.";
    readonly cutTuplet: "This would part a tuplet. Choose all of its notes, or take it away first with Back to one note.";
    readonly noTupletHere: "Choose a note of a tuplet to turn it back into one note.";
    readonly endingStops: "The ending stops behind this note, so it cannot be longer.";
    readonly noTupletLength: "A note of a tuplet lasts to the end of the tuplet at most.";
    readonly noTupletRoom: "A tuplet stays inside one bar, on one line of music: written here, this one would run over the end of it.";
    readonly inTuplet: "These notes would begin or end inside a tuplet. Choose another place, or take the tuplet away first with Back to one note.";
    readonly noMark: "Choose a note, a rest or a bar line to put this on.";
    readonly noTimedMark: "Choose a note or a rest to put this on.";
    readonly noNoteMark: "Choose a note to put this on.";
    readonly noSlashRest: "A rest that fills its bar, or is hidden, cannot be drawn as a slash. Press \"Fill with slashes\" to write one for each beat.";
    readonly noStemless: "Only a quarter note can be drawn without its stem. Give the note that value first.";
    readonly noText: "Choose a note or a rest to write this over.";
    readonly noBeat: "There is no beat on that side.";
    readonly noBar: "Choose a note or a bar line first.";
    readonly noBarLine: "Choose a bar line to change.";
    readonly noDottedLine: "A dotted line stands inside a bar. Choose the note it is to come in front of.";
    readonly linedParts: "A bar with two parts cannot have a dotted line in it. Take the line or one of the parts away first.";
    readonly noBarThere: "There is no bar on that side.";
    readonly endingStopped: "The bracket of an ending goes on over plain bar lines only. A repeat, a double bar line or another ending stands in its way.";
    readonly noLineAfter: "No line of music comes after the last bar.";
    readonly noLineBefore: "The music begins with this note. Choose a later one to begin a new line with it.";
    readonly noLineInNote: "In another voice no note begins at this time, so no line can begin here. Choose a note that begins together with one in every voice.";
    readonly noLineInGroup: "A line cannot begin inside a tuplet or a dotted pair. Choose its first note, or one behind it.";
    readonly noLineInParts: "A bar with a second part stands on one line of music. Choose the first note of a bar to begin a new line with it.";
    readonly noLabelPlace: "No label is drawn over a note that only a second part has. Choose a note of the first part.";
    readonly noLastBar: "A score keeps one bar at least.";
    readonly noMeter: "Write a time signature such as 3/4.";
    readonly noMeterHere: "This bar has no time signature of its own to take away. Write one such as 3/4.";
    /** `4/4` for one staff alone, where the others are in 3/4. */
    readonly noStaffTime: "Bars that stand above each other are equally long. Set this time for all staves.";
    readonly noTitle: "Write a title first.";
    readonly noOrder: "Choose the key of the score first, under Key signatures: the order of its parts stands in front of it.";
    readonly nameTaken: "Another note of the chord stands where its other name would. Change that note first.";
    readonly noKey: "Write a key such as G, F#m or Bb.";
    readonly noTempo: "Write a tempo such as 1/4=96.";
    readonly noTempoHere: "This bar has no tempo of its own to take away. Write one such as 1/4=96.";
    readonly noJoinLines: "These two lines cannot be joined as they are written. Put right any problems the score editor lists, or join them in Source.";
    readonly noVoice: "There is no such voice in this score.";
    readonly noSetting: "Write a whole number, such as 2 or -2.";
    readonly noCount: "Write how many bars, such as 4.";
    readonly lastVoice: "A score keeps one voice at least.";
    readonly noWords: "Choose a note to write a word under.";
    readonly noWordBefore: "A hyphen leads on from the word before it, and there is none in front of this note.";
    readonly noWordHere: "There is no word under this note. Choose a note that has one, or write it first.";
    readonly noNoteToHold: "There is no note after this word to hold it over.";
    readonly noWordToJoin: "There is no word after this one to sing on its note.";
    readonly noSungNotes: "Write some notes first: the words go under them.";
    readonly noVerse: "This verse has no words: there is nothing to remove.";
    readonly noRoomForWords: "The words can only move back to a note without one: choose such a note first, or take a word away.";
    readonly noBeam: "Choose notes shorter than a quarter note, side by side in one bar, to beam them.";
    readonly noInnerBeam: "Choose a note under one beam with the note before it, both 16th notes or shorter.";
    readonly noThirdBeam: "Choose a note under one beam with the note before it, both 32nd notes or shorter.";
    readonly noRoom: "There is no extra room in front of this.";
    readonly noSpaceOver: "There is no extra space over this line of music.";
    readonly noPageOver: "This is the first line of music. Choose a note of a later one to begin a new page with it.";
    readonly noGrace: "A grace note leads to a note. Choose the note it leads to.";
    readonly noGraceHere: "There are no grace notes here. Choose a note that has some.";
    readonly graceLength: "Grace notes are eighth notes to 64th notes.";
    readonly noGraceAfter: "Choose the note the grace notes come after.";
    readonly graceEndsPart: "Only the last part of a bar can end with grace notes. Choose the last note of that part.";
    readonly graceAlone: "One grace note alone is always drawn as an eighth note. Write another beside it first.";
    readonly graceDot: "Grace notes are drawn without dots.";
    readonly barRestDot: "A rest for a whole bar has no dots.";
    readonly noPart: "There is only one part in this bar. Choose a note of the part to take away.";
    readonly noPartLeft: "This bar has four parts already. Take one of them out of it first.";
    readonly noPartNote: "Choose the notes to move to another part.";
    readonly partTaken: "That part has something else at this place already: notes of other lengths, or a rest with a chord or a text over it. Choose another part, or take that away first.";
    readonly noSwap: "Only one part is written here. Choose a bar with a second part.";
    readonly partOnTwoLines: "A bar with a second part stands on one line of music. Join the two lines first with Line break.";
    readonly noRest: "Choose a rest to hide it, or to show it again.";
    readonly gracesOfRest: "The grace notes in front of a hidden rest are not drawn. Take them away first.";
    readonly noTime: "Choose the notes or rests whose time to take out of the bar.";
    readonly noEmptyBar: "A bar keeps one note or rest at least. Delete the bar instead.";
    readonly noPickup: "A pickup is shorter than a bar of the time signature.";
    readonly noBrace: "A brace joins two staves or more. Add a voice first.";
    readonly noBracket: "A bracket joins two staves or more. Add a voice first.";
    readonly noMove: "There is no other staff to move this one past.";
    readonly noJoin: "Bar lines run through two staves or more. Add a voice on a staff of its own first.";
    readonly noStaffAbove: "This voice is on the top staff: there is no staff above it to share.";
    readonly noSplitNote: "Choose a note inside the bar: the new bar begins with it.";
    readonly noSplit: "A bar cannot be parted here: a bar begins at this note already, or the bar is shorter in another voice.";
    readonly noJoinBars: "A repeat or an ending stands at this bar line. Take that away first.";
    readonly noRebar: "A bar line would fall inside a tuplet. Take the tuplet away first with Back to one note.";
    readonly barred: "The bar lines stand where the time signature puts them already.";
    readonly barredFromHere: "From this bar on, the bar lines stand where the time signature puts them already.";
    readonly unevenParts: "The bars are not as long in every voice here, and one of them has a second part. Put right the problems the score editor lists first.";
    readonly freeTime: "This part of the score has no time signature to set its bars by.";
    readonly noSign: "This is not there any more.";
    readonly startClef: "Every staff has a clef. Choose another one under Clefs.";
    readonly startKey: "Choose another key under Key signatures: C major has no sharps or flats.";
    readonly startTime: "Choose another time, or none, under Time signatures.";
    readonly songTempo: "This is the tempo of the song. Under Tempo the score gets one of its own.";
};
/** A note to write. */
export interface ScoreNewPitch extends ScorePitch {
    /** The signs in front of it among notes struck together: its finger, its head. */
    signs?: string;
}
/** The notes of an event as they are written anew, somewhere else or changed. */
export declare const readScorePitches: ({ notes }: ScoreEvent) => ScoreNewPitch[];
/**
 * The same notes where they are held on, tied to the ones before: they look
 * the same, but nothing is played anew — no finger comes down.
 */
export declare const holdScorePitches: (pitches: readonly ScoreNewPitch[]) => ScoreNewPitch[];
/**
 * The sign in front of a note, or of several struck together, that gives it a
 * head of its own: a cross, a diamond. Empty where it has none.
 */
export declare const readScoreHeadSign: ({ lines }: ScoreWalk, { line, firstToken, coreFirstToken }: ScoreEvent) => string;
/** A grace note to write, with its length as it stands behind it. */
export interface ScoreNewGrace extends ScorePitch {
    length: string;
}
/** What is written with a note, to be written with it again somewhere else. */
export interface ScoreNewDress {
    /**
     * In front of its grace notes: its chord symbol, its texts, its signs, and
     * the slurs that begin at it.
     */
    front?: string;
    /** Its grace notes, with whatever else stands between their braces. */
    graces?: readonly (string | ScoreNewGrace)[];
    /** Between its grace notes and the note. */
    near?: string;
    /** Behind it: the ends of slurs. */
    back?: string;
    /** Whether it is drawn without a stem, where it is a quarter note. */
    isStemless?: boolean;
}
/** Notes to write: one, several struck together, or none — a rest. */
export interface ScoreNewNotes {
    pitches: readonly ScoreNewPitch[];
    /** How long, as written: in whole notes, before a tuplet shortens it. */
    length: Fraction;
    /** A rest that is not drawn (`x`): what a further part of a bar is filled with. */
    isHidden?: boolean;
    /** Whether a tie leads on from them. */
    isTied?: boolean;
    /** The same for each of them, where they differ. */
    ties?: readonly boolean[];
    /** Whether their accidentals are written even where the key says them. */
    isSpelledOut?: boolean;
    /** What is written with them. */
    dress?: ScoreNewDress;
    /** Whether they go on with the note before them: no word is sung to them. */
    isHeld?: boolean;
}
/**
 * One note head, dotted or not — or one rest. `dots` is the most it may have:
 * a second one is for who asks for it, not for time that has to be filled.
 */
export declare function isPlainScoreLength(length: Fraction, { isRest, dots }?: {
    isRest?: boolean;
    dots?: number;
}): boolean;
/**
 * The fewest notes that last `length` together, to be tied: 5/8 is a half and
 * an eighth. The short one comes first where the long one would start off its
 * beat. `null` for a length no notes add up to (a third of a beat).
 */
declare function splitNoteLength(length: Fraction, position: Fraction, isRest?: boolean): Fraction[] | null;
/**
 * Rests that last as long as they are meant to. In a time whose bars are
 * shorter than a whole note, a whole rest is one of those bars: two half rests
 * are written where four quarters are meant.
 */
export declare const spellScoreRests: (lengths: readonly Fraction[], meter: ScoreMeter | null) => Fraction[];
/**
 * The rests that fill `length` from `position` of a bar, each beginning where
 * a note of its length may: after one quarter note of 4/4 a quarter rest and
 * a half rest, never the other way round. In 6/8 a beat is a dotted quarter.
 */
export declare function fillScoreRests(position: Fraction, length: Fraction, meter: ScoreMeter | null): Fraction[] | null;
/**
 * The rests of a whole bar, as long as `fallback` where its time does not say:
 * one where one rest can be that long.
 */
declare function fillScoreBar(meter: ScoreMeter | null, fallback: Fraction): Fraction[];
declare const formatRests: (lengths: readonly Fraction[], unit: Fraction) => string;
/** Events in another order: `null` is a new bar line, `'rest'` a new rest. */
type ScoreOrder = readonly (number | 'rest' | ScoreRowItem | null)[];
interface Splice {
    line: number;
    start: number;
    end: number;
    text: string;
    order: number;
}
/** What is written in the place of others, for the words under them. */
export interface ScoreRowItem {
    kind: ScoreRowEvent;
    /** The events it stands for: the first of them with words gives them on. */
    from: readonly number[];
}
/**
 * No part of a bar: that of rests which a note is to come in the place of, and
 * of a dotted line, which ends none.
 */
export declare const NO_PART = -1;
/**
 * One edit in the making. It is told which notes move and which are written
 * anew, and writes the text for it: accidentals, ties, slurs and the words
 * under the notes.
 */
export declare class ScoreRewrite {
    #private;
    constructor(walk: ScoreWalk);
    /** Give a written note another pitch. */
    move(note: ScoreEventNote, pitch: ScorePitch): void;
    /** Write the accidental of a note, whether it needs one or not. */
    spellOut(note: ScoreEventNote): void;
    /**
     * Write `items` in the place of the notes and rests from `first` to `last`,
     * which follow one another in a line. What is written in front of `first`
     * stays; with `dropsTuplet`, the tuplet it opens does not.
     */
    replace(first: ScoreEvent, last: ScoreEvent, items: ScoreNewNotes[], dropsTuplet?: boolean): void;
    /**
     * Write a grace note in front of a note that stays: in front of `before`,
     * one of the grace notes it has, or after the last of them.
     */
    grace(event: ScoreEvent, pitch: ScorePitch, before?: ScoreEventNote | null, length?: string): void;
    /** Take grace notes in front of a note away: all of them, or one. */
    ungrace(event: ScoreEvent, only?: ScoreEventNote | null): void;
    /**
     * Say which notes of a written event a tie leads on from. Only those stay
     * tied that the next notes take up.
     */
    tie(event: ScoreEvent, tied: readonly boolean[]): void;
    /**
     * Take events out of the reading: their text is the caller's to remove,
     * with {@link splice}. The words under their notes go with them, and so does
     * the other half of a slur that begins or ends at one.
     */
    drop(events: readonly number[]): void;
    /**
     * Say that rests or bar lines are written anew next to `event` — in front of
     * it, or after it: their text is the caller's to write, with {@link splice}.
     * The words under the notes around them stay where they are. Rests of another
     * part of the bar name that `part`: what the event is tied to follows it still.
     * Rests of {@link NO_PART} come between nothing that is tied at all, and a
     * line of it ends no accidental.
     */
    insert(event: ScoreEvent, kinds: readonly ScoreRowEvent[], isAfter?: boolean, part?: number | null): void;
    /**
     * Spell the notes from `event` on as if a bar began there. Of a bar with
     * several parts, the caller writes the bar line itself, once all of it is
     * spelt.
     */
    spellFrom(event: ScoreEvent): void;
    /** Spell the notes after a bar line as if they stood in the bar before it. */
    spellThrough(line: ScoreEvent): void;
    /**
     * Say that events are written in another order: the words under them go
     * along. `null` stands for a new bar line, `'rest'` for a new rest, an item
     * for something else written anew; what is left out goes.
     */
    reorder(events: readonly number[], next: ScoreOrder): void;
    /** Change the text itself, where no note is concerned. */
    splice(line: number, start: number, end: number, text: string): Splice;
    /** The lines once everything asked for is written. */
    finish(): string[];
    /** Where an event that stays is written once the edit is made. */
    placeOf(event: ScoreEvent): ScorePlace;
    /** Where new notes are written once the edit is made. */
    placeOfNew(item: ScoreNewNotes): ScorePlace | null;
    /** Where the text of a splice begins once the edit is made, `offset` on. */
    placeIn(splice: Splice, offset?: number): ScorePlace;
}
/** How to move a note: by semitones, along the staff, or by octaves. */
export type ScorePitchMove = {
    semitones: number;
} | {
    steps: number;
} | {
    octaves: number;
};
/**
 * An event, one note of a group of notes struck together, or one of the grace
 * notes in front of it.
 */
export interface ScoreNoteTarget {
    event: number;
    note?: number;
    grace?: number;
}
/**
 * Which of the notes struck together are meant: all of them (`null`), the one at
 * such a place among them or, of several chords, those at the places that are
 * given for each. Of a chord that is not named, all are.
 */
export type ScoreMeantNotes = number | null | ReadonlyMap<number, readonly number[]>;
/** Whether the note at a place of an event is one that is meant. */
export declare function isScoreNoteMeant({ index, notes }: ScoreEvent, place: number, only: ScoreMeantNotes): boolean;
/** The written notes that are meant, each with the event it is written at. */
export declare function findScoreTargetNotes(walk: ScoreWalk, targets: readonly ScoreNoteTarget[]): {
    event: ScoreEvent;
    note: ScoreEventNote;
}[];
/**
 * The same, each with all it is held as: tied notes sound as one, and have one
 * pitch. A note that is held is there once, whichever of it is meant.
 */
export declare function findHeldScoreTargets(walk: ScoreWalk, targets: readonly ScoreNoteTarget[]): (ScoreHeldNote & {
    held: ScoreHeldNote[];
})[];
/** Why no note can have such a pitch: it is higher, or lower, than any there is. */
export declare const refuseScorePitch: (pitch: ScorePitch) => ScoreEditRefused;
/**
 * Move notes up or down. A semitone is spelt for the key (sharps on the way
 * up, flats on the way down); a step along the staff lands on what the key
 * has there. A note that is held moves as a whole; another tie that no longer
 * joins two notes of one pitch goes.
 *
 * Several moves are made one after the other before anything is written: what
 * the notes passed on their way leaves no accidental behind.
 */
export declare function moveScoreNotes(walk: ScoreWalk, targets: readonly ScoreNoteTarget[], ...moves: readonly ScorePitchMove[]): ScoreEdit;
/**
 * Give written notes a pitch — all that is meant the same one. How long they
 * sound, and what is written at them, stays; so does a tie of a held note.
 */
export declare function setScoreNotePitch(walk: ScoreWalk, targets: readonly ScoreNoteTarget[], pitch: ScorePitch): ScoreEdit;
/** The signs a rest is drawn as a slash by, for a beat to strum: `!style=rhythm!z2`. */
export declare function listScoreSlashSigns(walk: ScoreWalk, event: ScoreEvent): ScoreToken[];
/** Whether a rest is drawn as a slash. */
export declare const isScoreSlash: (walk: ScoreWalk, event: ScoreEvent) => boolean;
/**
 * Turn notes into rests of their length, and slashes into ordinary rests; the
 * bar stays as long as it was. Where `only` some of the notes struck together
 * are meant, the others stay.
 */
export declare function clearScoreEvents(walk: ScoreWalk, targets: readonly number[], only?: ScoreMeantNotes): ScoreEdit;
/**
 * Give the voice `voiceId` room for more: the bar it ends in is filled up with
 * rests, or, where that bar is full, a bar of rests follows it — in front of
 * the closing bar line of the tune, if there is one. A tune without a time
 * signature has no full bar: there its last one gets `needed` more, and no line
 * comes behind that. Without `needed`, a bar follows, as long as a whole note.
 * With `isWhole`, as many bars follow at once as last for `needed`.
 *
 * A voice that ends before another one gets the bar alone, written like the
 * one it comes to stand beside: so it catches up. Where the music ends, every
 * voice that goes on until there gets the bar; without a `voiceId`, too.
 *
 * A change behind the last bar is for the bar to come. Where one has a line
 * for itself the bars come in the next line, in every voice: the lines of the
 * voices are drawn one under the other. `placeOf` is where an event is then.
 * An ending the music ends in stays over the bars it has.
 *
 * The last bar of a tune with a pickup is short, and is filled up as well,
 * unless it repeats: then the pickup follows it. The pickup itself is a full
 * bar as it is.
 */
export declare function extendScore(walk: ScoreWalk, needed?: Fraction, voiceId?: string, { isWhole }?: {
    isWhole?: boolean | undefined;
}): ScoreEditDone & {
    placeOf(event: ScoreEvent): ScorePlace;
};
/** How long a bar lasts: as long as the longest of its parts. */
export declare const measureScoreBar: ({ parts }: ScoreBar) => Fraction;
/**
 * The rests a part of a bar needs to last as long as the bar does: a half one
 * in `C8 & E4`. None where it does, or where there is nothing of it yet.
 */
export declare function listMissingScoreRests(bar: ScoreBar, part: number): Fraction[];
/**
 * Give a bar a part of its own number, and those before it: after an `&`,
 * filled with a rest nobody sees. One that ends before the bar does is filled
 * up. `false` where it has one as long as the bar, or where the bar is written
 * on two lines, which a part cannot be.
 */
export declare function addScorePart(rewrite: ScoreRewrite, walk: ScoreWalk, bar: ScoreBar, part: number): boolean;
/** The score with that part in a bar of a voice: see {@link addScorePart}. */
export declare function openScorePart(walk: ScoreWalk, voiceId: string, number: number, part: number): string[] | null;
/** Whether a sign is a dynamic that holds up to the next one: `sfz` is for its own note. */
export declare const isLastingScoreDynamic: (name: string) => boolean;
/** The chord symbol and the texts in front of a note, as they are written. */
export declare const readScoreAnchored: (walk: ScoreWalk, event: ScoreEvent) => string;
/**
 * What stands in place of a tuplet where that has more to say than its first
 * note: a chord symbol or a text over a later one has to stand at a note, and
 * none but those of a tuplet begin where they do. The first of them goes to
 * where the tuplet begins; several share its time. A change of clef or key
 * among its notes, `after`, goes behind it.
 * `null` where all of it stands at the first note, or its time is no note's.
 */
export declare function levelScoreTuplet(walk: ScoreWalk, members: readonly ScoreEvent[], pitches: readonly ScoreNewPitch[]): {
    items: ScoreNewNotes[];
    after: string;
} | null;
/** A note to write over what is there: its pitches (none for a rest) and length. */
export interface ScoreNoteInput {
    pitches: readonly ScoreNewPitch[];
    /** In whole notes: 1/4 for a quarter note. */
    duration: Fraction;
    /** Whether a tie leads on from it, where the next note has its pitch. */
    isTied?: boolean;
    /** Which of its notes one leads on from, where they differ. */
    ties?: readonly boolean[];
    /** A rest that is not drawn. */
    isHidden?: boolean;
    /** Whether its accidentals are written even where the key says them. */
    isSpelledOut?: boolean;
    /** What is written with it. */
    dress?: ScoreNewDress;
    /** Whether it goes on with the note before it: no word is sung to it. */
    isHeld?: boolean;
    /** Whether the grace notes that stand there were written for it. */
    isLedTo?: boolean;
    /**
     * Whether it lasts as long as it says where a tuplet begins, which goes then:
     * else it takes the place of the first note of that.
     */
    isOverTuplet?: boolean;
}
/** A stretch of time in a bar that a note is written into, or a part of one. */
interface NoteStretch {
    /** When in its bar it begins. */
    time: Fraction;
    length: Fraction;
    meter: ScoreMeter | null;
    /** Whether the note has begun in front of it, and whether it ends with it. */
    isBegun: boolean;
    isEnd: boolean;
}
/**
 * What a note or a rest is written as in such a stretch: one or several, notes
 * tied to each other. A slur ends behind the last of the notes it is written as
 * — or behind the first, where another one begins; the rest of what is written
 * with it stands at the first. `null` where none last as long together.
 */
export declare function spellScoreStretch(input: ScoreNoteInput, { time, length, meter, isBegun, isEnd }: NoteStretch): ScoreNewNotes[] | null;
/** The rests in place of what is left of `over`, which a note ended inside of. */
export declare const fillBehindScoreNote: (over: ScoreEvent, time: Fraction, length: Fraction) => ScoreNewNotes[] | null;
/**
 * What the next note is written over, behind an event of its part. The next bar
 * may have no such part yet: it begins where the bar does.
 */
export declare function findBehindScoreNote(walk: ScoreWalk, { index, voice, bar, part }: ScoreEvent): ScoreEvent | null;
/**
 * Write a note, a group of notes or a rest at the event `at`, over what is
 * there: it takes the time of the notes and rests it covers, and what is left
 * of the last one becomes rests. A note longer than the rest of its bar is
 * tied into the next; where the tune ends first, bars of rests are added. In
 * a tuplet or a dotted pair the note takes the place, and the length, of the
 * one it is written over.
 *
 * Over several notes, it gets the jumps, the fermatas and the like of them all.
 * A dynamic at a later one holds from the next note on that is left.
 */
export declare function writeScoreNotes(walk: ScoreWalk, at: number, input: ScoreNoteInput): ScoreEdit;
/**
 * Which notes of an event a tie leads on from where it lasts until `end`, in
 * whole notes from the start of its voice: those that are held on by what
 * begins then. Another tie led to a note that is gone.
 */
export declare const readTiesUntil: (walk: ScoreWalk, event: ScoreEvent, end: Fraction) => boolean[];
/**
 * Make a note or a rest longer or shorter. Longer, it takes the time of what
 * follows it; shorter, it leaves rests.
 */
export declare function resizeScoreEvent(walk: ScoreWalk, at: number, duration: Fraction): ScoreEdit;
export { fillScoreBar, formatRests as formatScoreRests, splitNoteLength as splitScoreNoteLength, };
