import { type ScoreDefaults, type ScoreProblem } from '../../OpenLyric/domain/score/score-check.js';
import { type ScoreClipRow } from '../../OpenLyric/domain/score/score-edit-across.js';
import { type ScoreTextPlace } from '../../OpenLyric/domain/score/score-edit-marks.js';
import { type ScoreEdit, type ScoreMeantNotes, type ScoreNewGrace, type ScoreNoteTarget, type ScorePitchMove, type ScorePlace } from '../../OpenLyric/domain/score/score-edit.js';
import { type ScoreSign, type ScoreSignClip } from '../../OpenLyric/domain/score/score-edit-signs.js';
import { type ScoreSpanStep } from '../../OpenLyric/domain/score/score-edit-span-ends.js';
import { type ScoreTextPoint } from '../../OpenLyric/domain/score/score-edit-text-places.js';
import type { ScoreTupletKind } from '../../OpenLyric/domain/score/score-edit-tuplets.js';
import { type ScorePitch } from '../../OpenLyric/domain/score/score-pitch.js';
import { type Fraction, type ScoreNoteHead } from '../../OpenLyric/domain/score/score-time.js';
import { type ScoreEvent, type ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
/**
 * What the score editor knows while it is open, with nothing of the page in
 * it: the lines of the score, what is selected, where the next note goes, the
 * note value the toolbar is set to, and every step that can be taken back.
 *
 * The lines are the model. Every change is one of the edits of the notation
 * core (`domain/score/score-edit*.ts`), run through {@link run}: it writes the
 * new lines, reads them again, and finds what was selected in the new reading.
 */
/** Selecting, writing notes, or writing the words under them. */
export type ScoreEditorMode = 'select' | 'note' | 'lyrics';
/** What the next note is written as. */
export interface ScoreEditorInput {
    /** The note value: a quarter note is 1/4. */
    value: Fraction;
    /** How many dots it has: none, one or two. */
    dots: number;
    /** Whether a rest is written instead of a note. */
    isRest: boolean;
    /**
     * Whether the next notes are grace notes: written small in front of the
     * note the cursor is on, which stays as it is.
     */
    isGrace: boolean;
    /** The note value of the next grace notes. */
    graceValue: Fraction;
    /** The accidental of the next note; `null` for what the key says. */
    alteration: number | null;
    /** Whether the notes there are get other pitches, and keep their lengths. */
    isRepitching: boolean;
}
export interface ScoreEditorMessage {
    text: string;
    /** Something asked for that could not be done. */
    isRefusal: boolean;
}
/** What changed, for whoever shows it. */
export interface ScoreEditorChange {
    /** The notation: the paper is to be drawn anew. */
    lines: boolean;
    /** What is selected, or where the next note goes. */
    selection: boolean;
    /** The mode, the voice, or what the next note is written as. */
    input: boolean;
    message: boolean;
}
/** Where an event is, and what it is, for a line of status. */
export interface ScoreEventSummary {
    /**
     * The number of its bar: 1 for the first, unless the score says another;
     * `null` for a pickup, which has none.
     */
    bar: number | null;
    /** Counted from 1; `null` for what ends a bar, which is on none of its beats. */
    beat: number | null;
    kind: ScoreEvent['kind'];
    /** Whether it is one of the grace notes in front of a note. */
    isGrace: boolean;
    /** Whether it is a rest that is not drawn. */
    isHidden: boolean;
    /**
     * Whether it only stands for a beat, inside a longer note: a rest that is
     * there for the chord symbol, the text or the dynamic on that beat.
     */
    isBeat: boolean;
    /** Whether it is a slash: a beat to be played as whoever plays sees fit. */
    isSlash: boolean;
    /**
     * Its notes by name: `C♯5`. Middle C is `C4`. Where one note of several is
     * meant, that one. Of a change, what it says.
     */
    names: string[];
    /** How long it sounds, in whole notes. */
    length: Fraction;
    voice: string;
    /** Which part of its bar it is in, from 0, and how many the bar has. */
    part: number;
    partCount: number;
}
/**
 * The notes that were copied last. A session writes them here and reads them
 * from here, so sessions handed the same one share what is copied.
 */
export interface ScoreClipboard {
    /** The notes of each voice they are of, and of each part of its bars. */
    rows: readonly ScoreClipRow[];
    /** Instead of notes, a grace note that was copied by itself. */
    grace?: ScoreNewGrace | null;
    /** Or a word, a chord symbol or a sign. */
    sign?: ScoreSignClip | null;
}
type Listener = (change: ScoreEditorChange) => void;
/** A breve, which is two whole notes, down to a 64th. */
export declare const SCORE_NOTE_VALUES: readonly Fraction[];
/** `C♯5`: the letter, what alters it, and the octave. Middle C is `C4`. */
export declare function nameScorePitch({ step, alteration }: ScorePitch): string;
export declare class ScoreEditorSession {
    #private;
    readonly defaults: ScoreDefaults;
    constructor(lines: readonly string[], defaults?: ScoreDefaults, clipboard?: ScoreClipboard);
    get lines(): readonly string[];
    get walk(): ScoreWalk;
    /** What the checker of the notation has to say about it as it stands. */
    get problems(): readonly ScoreProblem[];
    /** The selected events, in the order written. */
    get selection(): readonly number[];
    /** The selected event the arrow keys move from. */
    get focus(): number | null;
    get focusEvent(): ScoreEvent | null;
    /**
     * What the keys go on from: the focus or, once nothing is selected any more,
     * what had it last, wherever that is now.
     */
    get origin(): number | null;
    /**
     * Where what is chosen begins: a change of key starts there, a chord symbol
     * stands over it and it is played from there. Writing notes, with nothing
     * selected, it is where the next one goes, if something stands there.
     */
    get start(): number | null;
    /** Where what is chosen ends: a repeat of it ends there. */
    get end(): number | null;
    /**
     * Where something is put in between the notes: a change of key, a bar line.
     * It is where the selection begins or, while notes are written, where the
     * next one goes.
     */
    get place(): number | null;
    /**
     * The notes and rests of the voice and the part that is written in, one
     * after the other: the places a note can be written at.
     */
    get path(): readonly number[];
    /**
     * The bar lines the next note can go in front of: each ends a bar that is
     * too short, in any voice, and what it lacks is free. Notes that are given
     * other pitches, and grace notes, take no time: there are none for them.
     */
    get freeEnds(): readonly number[];
    /** Whether the next note goes into time that a bar lacks: see `freeEnds`. */
    get isInFreeTime(): boolean;
    /** Whether the selection goes up to what is selected next. */
    get isRanging(): boolean;
    /** One note of the focused group of notes, where only that one is meant. */
    get note(): number | null;
    /**
     * Of the chosen notes struck together, those that are meant, as the edits and
     * the paper take them: one, or some of several chords; `null` is for all.
     */
    get only(): ScoreMeantNotes;
    /** How many notes are meant, where some are without the rest of their chord. */
    get apartCount(): number | null;
    /** Whether a note is one of several that are meant: it is moved with them. */
    isOneOfSeveral(index: number, note?: number | null): boolean;
    /** One of the grace notes in front of the focused note, where it is meant. */
    get grace(): number | null;
    /**
     * What is selected besides the notes: a word, a slur, a title. What is
     * selected then is the event it is at, but only this is meant.
     */
    get sign(): ScoreSign | null;
    /**
     * Whether what is selected has ends to be moved: a slur, a hairpin, a
     * glissando or an ending.
     */
    get hasSpanEnds(): boolean;
    /** Whether a slur goes on with every note that is written. */
    get isSlurring(): boolean;
    /**
     * Writing notes: the note or rest the next one is written over; `null`
     * after the last one, where the tune grows. In front of a bar line, where a
     * bar is too short, it is the line: see `freeEnds`.
     */
    get cursor(): number | null;
    get mode(): ScoreEditorMode;
    get input(): Readonly<ScoreEditorInput>;
    /** How long the next note is: its value, with its dots. */
    get duration(): Fraction;
    /**
     * The note value there is to see: of the next note while notes are written,
     * of the selected one otherwise.
     */
    get shownValue(): ScoreNoteHead;
    /**
     * Whether an accidental is on, so that it is taken away when it is asked for
     * once more: chosen for the next note while notes are written, or written at
     * all the notes that are selected.
     */
    hasAccidental(alteration: number): boolean;
    /** The voice notes are written in. */
    get voice(): string;
    /**
     * The part of its bars notes are written in: 0 for the first. A bar gets the
     * part when the first note is written into it.
     */
    get part(): number;
    /** How many parts the bar has that is selected or written in. */
    get partCount(): number;
    /** Whether the last change came of typing text, which may go on. */
    get isTyping(): boolean;
    /** Which line of words is written: 0 for the first verse. */
    get verse(): number;
    /** The verse that is written in a voice: the one that was chosen there last. */
    getVerse(voice: string): number;
    get message(): ScoreEditorMessage | null;
    /** Whether the lines are not the ones the document has. */
    get isDirty(): boolean;
    /** The score, without the rest on a beat that was only gone to. */
    get keptLines(): readonly string[];
    get canUndo(): boolean;
    get canRedo(): boolean;
    get hasClipboard(): boolean;
    /** Hear of every change; the function returned stops that. */
    onChange(listener: Listener): () => void;
    /**
     * The selection as the edits of pitch take it: one note of a group of notes
     * or one grace note, where only that one is meant. Of several notes, the
     * grace notes in front of them go along — but not where some of a chord are
     * meant.
     */
    get targets(): ScoreNoteTarget[];
    /** How many voices the selected events are of. */
    get voiceCount(): number;
    /** The MIDI notes an event sounds — or the grace note meant — to be heard. */
    getMidi(index?: number | null): number[];
    /** What a note is called that is written at an event: as it is drawn there. */
    namePitch(pitch: ScorePitch, at: number | null): string;
    /** A voice by the name it was given, or else by its id, or its place. */
    nameVoice(voice: string): {
        name: string;
        isGiven: boolean;
    };
    /**
     * The MIDI note that is selected, or else one near to it: of a note before it
     * or, in a voice that has none, in the middle of its staff.
     */
    get nearMidi(): number;
    /**
     * The voices to choose from: which each is, and what it is called — by its
     * name, where it has one: `Soprano` says more than `Voice 1`.
     */
    listVoices(): (readonly [voice: string, name: string])[];
    /** Where an event is and what it is; `null` for none. */
    describe(index?: number | null): ScoreEventSummary | null;
    /**
     * Make an edit: `command` is given the score as it is read now. A refusal
     * becomes the message and changes nothing. What the edit says is selected
     * is; an edit that says nothing keeps the selection where it was. With
     * `keepsNote`, the notes of a group that were meant still are, or the one
     * grace note: the edit left them in their places among the others. `grace` is
     * the grace note to mean from now on, and `sign` what is meant then instead
     * of the event it is at, if it is still there. With `isStriking`, a chord
     * that is being written gets a note or loses one: the one that was added
     * last is meant then. An edit that comes of typing says whether it goes on
     * with the one before: both are one step back then. The rest on a beat that
     * was gone to goes with an edit that wrote nothing there, except where the
     * edit `opensBeat` itself.
     */
    run(command: (walk: ScoreWalk) => ScoreEdit, { keepsNote, grace, sign, isStriking, isContinued, opensBeat, }?: {
        keepsNote?: boolean;
        grace?: number | null;
        sign?: ScoreSign | null;
        isStriking?: boolean;
        isContinued?: boolean;
        opensBeat?: boolean;
    }): boolean;
    undo(): boolean;
    redo(): boolean;
    /**
     * Take the notation as it was written by hand. What is selected is what is
     * written at `at`, where the caret is. A change that goes on from the one
     * before it (`isContinued`) is taken back with it, in one step.
     */
    write(lines: readonly string[], { at, isContinued, }?: {
        at?: ScorePlace | null;
        isContinued?: boolean;
    }): void;
    /**
     * Select what is written at a place of the notation; nothing in between. In
     * the brackets of notes struck together it is the one note there, and
     * between the braces of grace notes the one grace note.
     */
    selectAt(place: ScorePlace): void;
    /** Whether there is a way to put right what the checker objects to. */
    canFixProblem(index: number): boolean;
    /** Put it right, where there is. */
    fixProblem(index: number): boolean;
    /** The document has these lines now: there is nothing left to apply. */
    markApplied(): void;
    /** Say something in the status line. */
    say(text: string, isRefusal?: boolean): void;
    /**
     * Select an event, or nothing. `isExtending` selects every note and rest
     * from where the selection began up to it — in its voice, or in all the
     * voices from the one to the other; `note` means one note of a group of
     * notes, `grace` one of the grace notes in front of it.
     */
    select(index: number | null, { isExtending, note, grace, }?: {
        isExtending?: boolean;
        note?: number | null;
        grace?: number | null;
    }): void;
    /**
     * Select something that is written at a note, or by itself: a word, a slur,
     * a title. Only that is meant then: cleared, it goes, and the notes stay.
     */
    selectSign(sign: ScoreSign): boolean;
    /**
     * Select what a box that was drawn takes in: notes and rests, wherever they
     * are — or, with `isAdded`, those as well.
     */
    selectMany(indexes: readonly number[], { isAdded }?: {
        isAdded?: boolean | undefined;
    }): void;
    /**
     * Take one more event into the selection, or out of it again — or, of notes
     * struck together, only the one at the place `note`.
     */
    toggleSelected(index: number, note?: number | null): void;
    /**
     * Select a whole bar by something in it, in its voice; `isExtending`, all the
     * bars from the one the selection began in.
     */
    selectBarAt(index: number, { isExtending }?: {
        isExtending?: boolean | undefined;
    }): boolean;
    /** Writing notes, go where the tune ends: the next one makes it longer. */
    goToEnd(voice?: string): void;
    /** Let the selection go up to what is selected next, or not. */
    toggleRanging(): void;
    /**
     * Every note and rest of the voice — asked again, or with `isEveryVoice`, of
     * every voice there is.
     */
    selectAll({ isEveryVoice }?: {
        isEveryVoice?: boolean | undefined;
    }): void;
    /**
     * Make whole bars of the selection: all there is in the bars it is in, in
     * each of its voices.
     */
    selectBars(): boolean;
    /**
     * Mean one of the notes struck together: the next one up (`1`) or down
     * (`-1`). Past the last of them it is what the part of the bar above or
     * below has at the same time; where there is none, all of them again.
     * Writing notes, it is one of the chord written last.
     */
    stepNote(direction: 1 | -1): boolean;
    /**
     * Go to the voice above (`1`) or below (`-1`) at the same time: to write
     * there, or to have the note it has then selected. Writing, the parts of the
     * bar come before the next voice.
     */
    stepVoice(direction: 1 | -1): boolean;
    /**
     * Select what the voice below (`1`) or above (`-1`) has at the same time as
     * well — going back, no longer.
     */
    extendToVoice(direction: 1 | -1): boolean;
    /**
     * Go to the next note or rest (`1`) or the one before (`-1`), through the
     * grace notes on the way; with `byBar`, to the first one of the next bar or
     * of this one. Writing notes, it is the place of the next note that moves,
     * as far as the end of the tune — and into the time that a bar lacks.
     */
    move(direction: 1 | -1, { isExtending, byBar, byNote, }?: {
        isExtending?: boolean;
        byBar?: boolean;
        byNote?: boolean;
    }): boolean;
    /**
     * Have the slur, the hairpin, the glissando or the ending that is selected
     * begin, or end, a note later (`1`) or earlier — an ending a bar. It stays
     * selected.
     */
    moveSpanEnd(step: ScoreSpanStep): boolean;
    /** Give the text by a note that is selected a place of its own. */
    placeText(point: ScoreTextPoint): boolean;
    /** Put the text by a note that is selected over it, under it or beside it. */
    putText(side: ScoreTextPlace): boolean;
    /**
     * Go to the next beat (`1`), or the one before (`-1`), to write a chord
     * symbol, a text or a dynamic on it; `byNote`, to a note on the way as well.
     * Inside a long note a rest that is not drawn is put there for that. With
     * nothing written on it, it is gone as soon as something else is selected.
     */
    stepBeat(direction: 1 | -1, { byNote }?: {
        byNote?: boolean | undefined;
    }): boolean;
    /**
     * Leave the beat that was gone to: with nothing written on it, what sounds
     * there is selected in place of it. What is written there stays, and stays
     * selected. Writing notes, the next one goes behind the note the beat is in.
     */
    leaveBeat(): void;
    /**
     * Whether the bar of what is selected has chord symbols and no notes: so the
     * chords of a song are written down that has no melody yet.
     */
    get hasOnlyChords(): boolean;
    /**
     * Select, write notes, or write words. Writing begins where the selection
     * does, with the note value there is to see; with nothing selected, where
     * something was last.
     */
    setMode(mode: ScoreEditorMode): void;
    /**
     * What a line or space of the staff stands for at an event: the note the
     * next one written there would be.
     */
    nameStep(step: number, at?: number | null): string;
    /** The notes a line of words goes on under, from an event on. */
    listSungFrom(at: number): number[];
    /** Write in another voice: the selection goes to the same place in it. */
    setVoice(id: string): void;
    /**
     * Write in another part of the bars. While selecting, what that part has at
     * the same time is selected. In a bar without it, notes are written: it is
     * there with the first of them, and the bar stays as it is until then.
     */
    setPart(part: number): void;
    /**
     * Choose a part of the bars. The notes that are selected go there, each at
     * the time it has. With none selected, and while notes are written, it is
     * the part that is written in.
     */
    choosePart(part: number): boolean;
    /**
     * Which line of words is written in a voice; a new one begins after the last,
     * and none further down, where empty ones would stand above it.
     */
    setVerse(verse: number, voice?: string): void;
    /**
     * Choose a note value. While selecting, the selected notes and rests take
     * it: longer, a note takes the time of what follows, shorter, it leaves
     * rests. A grace note takes no time: it is only drawn as what is chosen.
     */
    setValue(value: Fraction): boolean;
    /**
     * Twice as long (`1`), or half as long (`-1`): each of the selected notes, or
     * the next one that is written.
     */
    scaleValue(direction: 1 | -1): boolean;
    /**
     * Give the note value a dot, or two of them; where it has as many, take them
     * away. The selected notes with it.
     */
    toggleDot(dots?: number): boolean;
    /** Write rests instead of notes, or notes again. */
    toggleRest(): void;
    /**
     * Write the next notes as grace notes of the note the cursor is on, or as
     * notes again. Asked while selecting, it begins at the selected note. While
     * notes are written, with the cursor on none, they lead to the last of them.
     */
    toggleGrace(): void;
    /**
     * Give the notes there are other pitches, one after the other — how long
     * they are stays — or write new ones again.
     */
    toggleRepitching(): void;
    /**
     * Let a slur go on with every note that is written, from the last one on; or
     * end it at that one.
     */
    toggleSlurring(): void;
    /**
     * Choose an accidental. Writing notes, the next note gets it (asked twice,
     * it is let go of), or the one that was added to a chord last (asked twice,
     * the next one does); otherwise the selected notes get it. It is written
     * where the key says it already, too: there it reminds of the note.
     */
    setAlteration(alteration: number): boolean;
    /**
     * Write a note where the next one goes, and move on. While selecting, it is
     * what the selected note is changed into: it stays as long as it was. Over a
     * rest, or over several notes, writing begins at the first of them.
     * `isAdded` strikes the note together with the selected ones instead; added
     * to a grace note, it is one after it.
     */
    enterPitch(pitch: ScorePitch, { isAdded }?: {
        isAdded?: boolean | undefined;
    }): boolean;
    /** Write a rest where the next note goes, and move on. */
    enterRest(): boolean;
    /**
     * Divide the time of the note value that is chosen: the next notes are those
     * of a tuplet, beginning where the next one goes.
     */
    enterTuplet(kind: ScoreTupletKind): boolean;
    /** Write the note written last once more, tied to it: it is held on. */
    hold(): boolean;
    /**
     * Take back what was written last: the next note goes in its place. Of the
     * notes added to a chord, it is one after the other. While selecting, it is
     * what is selected that goes.
     */
    back(): boolean;
    /**
     * See to it that something stands where the next note goes: behind the last
     * one the score gets a bar more, and a bar that is too short is filled up. A
     * tune without a time gets no bar line where `isInBar`, but room for the next
     * note in the bar it ends in.
     */
    makeRoom({ isInBar }?: {
        isInBar?: boolean | undefined;
    }): boolean;
    /**
     * Do something where the next note goes, with room made for it. Both are one
     * step — and where nothing comes of it, what was added goes again. What may
     * stand inside a bar says so with `isInBar`, see {@link makeRoom}.
     */
    atCursor(act: () => boolean, { isInBar }?: {
        isInBar?: boolean | undefined;
    }): boolean;
    /**
     * Write the note on a line or a space of the staff: what the key has
     * there, or what the chosen accidental makes of it.
     */
    enterStep(step: number, options?: {
        isAdded?: boolean;
    }): boolean;
    /**
     * The note a line or a space of the staff stands for at an event, or where
     * the next note goes: what is in force there, by the bar or by the key — or
     * what the accidental that was chosen makes of it.
     */
    pitchAt(step: number, at?: number | null): ScorePitch;
    /**
     * Write a note by its letter (0 is C … 6 is B), in the octave nearest to
     * the note before, or to the one that is changed. Added to a group of notes,
     * it goes above them, or above the one that was added last while they are
     * written; added to a grace note, it is a neighbour of that one.
     */
    enterLetter(letter: number, { isAdded }?: {
        isAdded?: boolean | undefined;
    }): boolean;
    /**
     * Write the note a key of a keyboard stands for, named as it is where it is
     * written: in the bar, or in the key.
     */
    enterMidi(midi: number, { isAdded }?: {
        isAdded?: boolean | undefined;
    }): boolean;
    /**
     * Move the selected notes up or down. Moves that follow one another are made
     * from where the first one began: two semitones up is a whole tone, with no
     * trace of the note between.
     */
    transpose(move: ScorePitchMove): boolean;
    /** Strike another note with each selected one: `2` is a third above it. */
    addInterval(steps: number): boolean;
    /**
     * Take the selected notes away: each leaves a rest of its length. Some notes
     * of a group of notes leave the others, and so does one grace note. Of a
     * word, a slur or a sign that is selected, only that goes. One note alone
     * goes as long as it is held; of several, each as far as it is selected, and
     * the chord symbols and texts over them. With `isCut`, all goes that is kept
     * to be written elsewhere: signs that a rest could have as well.
     */
    clear({ isCut }?: {
        isCut?: boolean | undefined;
    }): boolean;
    /**
     * Write a sign anew that says something: a word, a chord symbol, a title.
     * Nothing takes it away.
     */
    writeSign(sign: ScoreSign, typed: string): boolean;
    /**
     * Write a chord symbol over a note or a rest, the way chords are written:
     * `am7` is `Am7`. No text takes it away.
     */
    writeChord(at: number, typed: string): boolean;
    /**
     * Write a text on one side of the first note that is selected — or, with no
     * side, a chord symbol over it. No text takes it off all that is selected.
     */
    writeText(place: ScoreTextPlace | '', typed: string): boolean;
    /**
     * Keep the selected notes and rests to write them somewhere else — or the
     * word, the chord symbol, the sign that is selected.
     */
    copy(): boolean;
    cut(): boolean;
    /**
     * Write what was copied, from the first selected note or rest on, every note
     * so many times as long as it was. With `isChords`, only its chord symbols are
     * written, over the notes that are there.
     */
    paste({ scale, isChords, }?: {
        scale?: Fraction;
        isChords?: boolean;
    }): boolean;
    /**
     * Write the selected notes once more, after themselves. They are selected
     * then, to be repeated again. Writing notes, it is the last one written.
     */
    repeat(): boolean;
    /**
     * Where an event is that something was pressed at in an earlier reading of the
     * score; `null` where there is nothing of it left.
     */
    follow(walk: ScoreWalk, index: number | null): number | null;
    /** The same of a word, a sign or a slur. */
    followSign(walk: ScoreWalk, sign: ScoreSign): ScoreSign | null;
}
export {};
