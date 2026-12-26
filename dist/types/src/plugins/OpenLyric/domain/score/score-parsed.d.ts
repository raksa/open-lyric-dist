import { type ScoreEndingLine } from './score-endings.js';
/**
 * What `abcjs` reads wrong in a tune, put right. Its reading goes through
 * these before it is drawn or played.
 */
/** A time signature, as `abcjs` reads it. */
export interface ParsedMeter {
    type?: string;
    value?: {
        num: string;
        den?: string;
    }[];
}
/** The signs of a key: its own, and the naturals that end the key before. */
interface ParsedKey {
    /** `HP` for the pipes. */
    root?: string;
    /** What its name goes on with: `#` or `b`, and `m` or a mode. */
    acc?: string;
    mode?: string;
    accidentals: {
        acc: string;
        note: string;
        verticalPos?: number;
    }[];
}
interface ParsedClef {
    type?: string;
    verticalPos?: number;
    /** The place of the line it is named after, from the one below the staff. */
    clefPos?: number;
    /** How many semitones off its notes the staff sounds. */
    transpose?: number;
}
/** A tempo: so many times a minute its beats, together, in whole notes. */
export interface ParsedTempo {
    duration?: number[];
    /** Missing where the tempo is said in words alone. */
    bpm?: number;
    /** Whether `abcjs` has the number from the name of the tempo, `Andante`. */
    suppressBpm?: boolean;
    /** The words in front of the number, and those behind it. */
    preString?: string;
    postString?: string;
}
/** The slurs that begin and end at a note or chord, by the name each has. */
interface ParsedSlurs {
    startSlur?: {
        label: number;
    }[];
    endSlur?: number[];
}
/** One note of a chord; `pitch` is its line or space. */
export interface ParsedPitch extends ParsedSlurs {
    pitch: number;
    /** Where the clef puts it: how far above the line below the staff. */
    verticalPos?: number;
    accidental?: string;
    /** A tie leads on from it. */
    startTie?: object;
    /** A tie from the note before leads to it. */
    endTie?: boolean;
    /** The head it has for itself. */
    style?: string;
    /** Of a grace note: how long it is beside the others, and its stroke. */
    duration?: number;
    acciaccatura?: boolean;
    /** Not of `abcjs`: a grace note struck with the one in front of it. */
    isJoined?: boolean;
    /**
     * Nor these: how many semitones the notes on the line or space above and
     * below are off, see {@link fitScoreTiedAccidentals}.
     */
    above?: number;
    below?: number;
}
type ParsedSide = 'vocalPosition' | 'volumePosition' | 'dynamicPosition' | 'ornamentPosition' | 'chordPosition';
export interface ParsedElement extends ParsedMeter, ParsedClef, ParsedSlurs, Partial<ParsedKey> {
    el_type: string;
    /** Where in the tune's text it is written. */
    startChar?: number;
    endChar?: number;
    duration?: number;
    /** `text` says how many bars a rest of several is for. */
    rest?: {
        type: string;
        text?: number;
    };
    /** The head all of its notes have; `rhythm` makes a rest a slash. */
    style?: string;
    pitches?: ParsedPitch[];
    /** The signs written at it, `!fermata!`, by the names `abcjs` has for them. */
    decoration?: string[];
    /** The chord symbols and texts written at it. */
    chord?: {
        name: string;
        position?: string;
    }[];
    /** The syllables under it, one of each verse. */
    lyric?: {
        syllable: string;
    }[];
    /** On which side of the staff each kind of sign goes: `above`, `below`. */
    positioning?: Partial<Record<ParsedSide, string>>;
    /** Where the stems behind it go: `up`, `down` or `auto`. */
    direction?: string;
    /** What a label over the music says. */
    title?: string;
    gracenotes?: ParsedPitch[];
    /** A tuplet begins: the number it is named after. */
    startTriplet?: number;
    /** What a length in it is multiplied by: two thirds in a triplet. */
    tripletMultiplier?: number;
    /** How many notes its sign goes over. */
    tripletR?: number;
    endTriplet?: boolean;
    /** An ending begins at this bar line: its number, or its words. */
    startEnding?: string;
    /** The ending in front of this bar line stops at it. */
    endEnding?: boolean;
    /** The number of the bar behind this bar line, printed over it. */
    barNumber?: number;
    /** Not of `abcjs`: a dotted bar line, see {@link fitScoreDottedLines}. */
    isDotted?: boolean;
    /** Nor this: what the clef in force here does, see {@link fitScorePartClefs}. */
    clefOffset?: number;
    /** Nor this: how loud its notes are, from 10 to 127, by `score-loudness.ts`. */
    loudness?: number;
    /** Nor this: the endings of another voice at it, see {@link fitScoreEndings}. */
    lead?: readonly ScoreEndingLine[];
}
export interface ParsedStaff {
    meter?: ParsedMeter;
    key?: ParsedKey;
    clef?: ParsedClef;
    /** The number of the first bar of the line, printed in front of it. */
    barNumber?: number;
    /** What each of its voices is called, in front of the line. */
    title?: string[];
    /** Which of the staves that a brace holds together it is. */
    brace?: 'start' | 'continue' | 'end';
    voices?: ParsedElement[][];
}
/** What is read here of a tune that `abcjs` has parsed. */
export interface ParsedTune {
    lines: {
        staff?: ParsedStaff[];
        /** A text between two lines of music: all of it, or its pieces. */
        text?: {
            text?: unknown;
        };
    }[];
    /** The fonts the tune names, with their sizes in points. */
    formatting?: {
        annotationfont?: {
            size: number;
        };
    };
    metaText?: {
        /** The tempo over all of it. */
        tempo?: ParsedTempo;
        /** The order its parts are played in: `AABA`. */
        partOrder?: string;
    };
}
/**
 * How `[M:none]` is composed once the music has begun: `abcjs` overlooks it
 * there, and goes on with bars as long as those before. No author writes a
 * time like this, and it is as many characters as `none`.
 */
export declare const FREE_PARSED_METER = "01/1";
/**
 * What stands in front of a rest that a part too short for its bar is composed
 * with. It means nothing in the notation, and tells it from the score's own.
 */
export declare const FILLING_REST_MARK = "`";
/**
 * How long a bar is, and the note its time counts, in whole notes; those of
 * common time where the music has no time signature.
 */
export declare function measureParsedMeter({ type, value }: ParsedMeter): {
    bar: number;
    beat: number;
};
/** Whether a time says how long a bar is: none does, and `M:none`, do not. */
export declare const isTimedMeter: ({ type, value }: ParsedMeter) => boolean;
/**
 * Keep every voice in its place, line by line, for a tune that is to be played.
 * `abcjs` takes the first voice of a line for the one that was first in the
 * line before. Where a voice has ended, or has no second part any more (`&`),
 * those below it move up: a tie that leads into the line is struck again.
 * A voice that is missing is put in, with nothing in it; a second part rests.
 */
export declare function fitScoreVoicePlaces({ lines }: ParsedTune, tune: string): void;
/**
 * Give each whole rest of a parsed tune the length of the bar it is in: it
 * fills that bar, however short the bar is. `abcjs` takes the length of a bar
 * from the last `M:` line, and overlooks a time written among the notes,
 * `[M:4/4]`: from there on, a voice that rests for a bar would get ahead of
 * the voices that play. A hidden rest, `x`, it never fills a bar with.
 */
export declare function fitScoreWholeRests(tune: ParsedTune): void;
/**
 * Keep each rest what it is, for a tune that is to be drawn: one that lasts as
 * long as its bar stands as a whole rest in the middle of it, any other is
 * drawn by its length. The engraver goes by the last `M:` line here too, and
 * would draw `z4` as a whole bar's rest in 4/4 where the line began in 2/4. A
 * rest that is drawn as a slash is one however long its bar is.
 */
export declare function shapeScoreRests(tune: ParsedTune): void;
/**
 * Give what is written with a length of 0 the quarter note it lasts, for a
 * tune that is to be played: a head without a stem, `A0`. `abcjs` draws it as
 * one and plays it so, but counts it for nothing in a tuplet.
 */
export declare function fitScoreStemlessNotes({ lines }: ParsedTune): void;
/**
 * Keep a second part of a bar, after `&`, with the first. To `abcjs` it is a
 * voice of its own, which rests in every bar that has no such part — for as
 * long as the lengths written there add up to, though a tuplet takes less
 * time than that, and a whole rest has been fitted to its bar since. Each of
 * those rests gets the length of what it stands beside. Beside room that is
 * left on the paper, `y`, it is room as well, and takes no time. A part that is
 * shorter than its bar rests until the bar ends, and so does one beside notes
 * without stems, which add up to nothing.
 *
 * Where the last bar of a line has no bar line behind it yet, `abcjs` takes
 * its second part for one more voice, if another bar of the line has one, too.
 */
export declare function fitScorePartRests({ lines }: ParsedTune): void;
/**
 * Keep the voices of a line together where one has room, a `y` or the grace
 * notes in front of a bar line. To `abcjs` it is an eighth note that nobody
 * sees: what comes after it would stand further to the right than what sounds
 * with it in the other voices. Those get as much room at the same time.
 */
export declare function fitScoreRoom({ lines }: ParsedTune): void;
/**
 * Know the grace notes that are written as a chord, `{[Bd]}`, for a tune that is
 * to be played: `abcjs` passes over the brackets, and plays one after the other.
 */
export declare function fitScoreGraceChords({ lines }: ParsedTune, tune: string): void;
/** Grace notes one after the other, with those of a chord together. */
export declare const groupScoreGraces: (graces: readonly ParsedPitch[]) => ParsedPitch[][];
/**
 * Have the grace notes between the last note of a bar and the bar line heard,
 * for a tune that is to be played: `abcjs` hangs them on room, and passes over
 * that. Their time is taken from the end of the note, at most half of it; one
 * that is held on through the bar line leaves them none.
 */
export declare function playScoreGracesAfter({ lines }: ParsedTune): void;
/**
 * The voices of a staff that are parts of one another's bars. Each second part
 * is a voice behind the others, and is written right behind the bar it shares.
 */
export declare function groupParts<Element extends {
    startChar?: number;
}>(voices: readonly Element[][]): Element[][][];
/**
 * Have the hairpins drawn that are written, and no others. Of two of one kind
 * that meet at a note, `!<)!!<(!`, `abcjs` draws the second only.
 */
export declare function fitScoreHairpins({ lines }: ParsedTune): void;
/**
 * Have an ordinary head drawn among notes struck together that have others:
 * `!style=x![!style=normal!CE]`. `abcjs` has it under another name there, and
 * stops where it does not find this one.
 */
export declare function fitScoreHeads({ lines }: ParsedTune): void;
/**
 * An ending that opens at the end of a line of music, `A2 |1`, is over the bars
 * of the next one: its bracket is drawn from the start of that, where `abcjs`
 * would begin it behind the last note, over nothing.
 */
export declare function fitScoreLateEndings({ lines }: ParsedTune): void;
/**
 * Name the voices of each line after the first by their short names, if they
 * have any, for a tune that is to be drawn. Of a line that was broken, every
 * piece begins with their full names before.
 */
export declare function fitScoreVoiceNames({ lines }: ParsedTune, tune: string): void;
/**
 * Have the stems of two parts of a bar, `c8 & E8`, go up and down, for a tune
 * that is to be drawn. Of several such bars in a row, `abcjs` does so in the
 * first only. And where a second part has nothing but hidden rests, to carry a
 * chord symbol or a dynamic, the first is left as if it was alone.
 */
export declare function fitScorePartStems({ lines }: ParsedTune, tune: string): void;
/**
 * The notes that have a staff to themselves, though it has several voices to
 * `abcjs`: whatever else is in their bar is not seen.
 */
export declare function listScoreLoneNotes({ voices, }: Pick<ParsedStaff, 'voices'>): ParsedElement[];
/**
 * Have a change of key or clef hold for all parts of a bar, for a tune that is
 * to be played. A second part, after `&`, is a voice of its own to `abcjs`: of
 * a `[K:D]` among the notes of the first it hears in the next line of music
 * only, and the first as little of one in the second. A clef holds from its
 * beat on, as it is seen to, for the other voices on the staff as well; a key
 * for what is written behind it.
 */
export declare function fitScorePartKeys({ lines }: ParsedTune): void;
/** A note or a rest: `y` is room, though `abcjs` calls it a note as well. */
export declare const isTimed: ({ el_type, rest }: ParsedElement) => boolean;
/**
 * Give hidden rests the signs back that are written at them: `abcjs` hides
 * these as well. A rest nobody sees is how a dynamic gets under a later beat of
 * a long note, `C8 & x4 !p!x4`. An empty chord symbol, which has kept such a
 * part from being thrown away, goes.
 *
 * `abcjs` hides rests of its own as well: it fills the parts up that a line has
 * less than another with copies of what stands in the others, note by note.
 */
export declare function fitScoreHiddenSigns({ lines }: ParsedTune, tune: string): void;
/**
 * Know the dotted bar lines, `.|`, for what they are. `abcjs` has none: it draws
 * the line like any other, and the dot over it, as the staccato of a note.
 */
export declare function fitScoreDottedLines({ lines }: ParsedTune): void;
/**
 * Have the chord symbols over a staff that sounds higher or lower than it is
 * written name what sounds, for a tune that is to be played: over the part of a
 * trumpet, `D` is a C. An octave makes no other chord.
 */
export declare function fitScoreChordPitches({ lines }: ParsedTune): void;
/** When each element of a voice begins, in whole notes, and when the last ends. */
export declare function timeElements(elements: readonly ParsedElement[]): number[];
/**
 * Keep the voices together, for a tune that is to be played. `abcjs` plays each
 * by itself: a second part of a bar, after `&`, has no rest there for what is
 * written behind the last bar line of a line of music, and knows nothing of
 * endings; a voice that ends before the others stays out when they go round a
 * repeat. {@link fitScoreVoicePlaces} has to come first.
 */
export declare function fitScoreVoiceTimes({ lines }: ParsedTune): void;
/**
 * Make one bar line of a thin one and of the one behind it that nobody sees,
 * `| [|]`: the second is there for the ending to stop at. The bracket would be
 * drawn a little past the line that is seen, and the staff, too, where the two
 * end a line of music.
 */
export declare function joinScoreEndingStops({ lines }: ParsedTune): void;
/** Take a time out that only says that there is none: nothing is drawn for it. */
export declare function dropScoreFreeMeters({ lines }: ParsedTune): void;
/**
 * Take an ending away that nothing is written in yet, `|2` where the music
 * stops, for a tune that is to be played: `abcjs` looks for what it repeats
 * there, finds nothing, and fails.
 */
export declare function dropScoreEmptyEndings({ lines }: ParsedTune): void;
/**
 * Have the notes of every tuplet added up, for a tune that is to be played.
 * `abcjs` gives the last of them what the others leave of the tuplet's time,
 * and takes that time to be as many notes as long as the first: after
 * `(3A3/2B/2c`, all that follows would come late. It adds them up only where
 * the sign goes over another number of notes than it is named after, so each
 * gets such a number — a hair less than what is written in the tuplet, which
 * counts as far.
 */
export declare function fitScoreTuplets({ lines }: ParsedTune): void;
export declare const measurePitch: ({ pitch, accidental, }: Pick<ParsedPitch, "pitch" | "accidental">) => number;
/**
 * Have a tie from one note of several struck together reach the note after it,
 * for a tune that is to be played: `abcjs` draws the one in `[Cc-] c`, but
 * strikes the second `c` as well, and without the accidental of the first. And
 * have a tie to another note lead nowhere: `abcjs` holds the `C` of `C- D C-`
 * to the end, and strikes it once.
 */
export declare function fitScoreChordTies({ lines }: ParsedTune): void;
/** A bar line as it is written, as far as the endings of a voice go by it. */
export declare const readParsedLine: ({ type }: ParsedElement) => string;
/** The same with the ending that begins at it. */
export declare const readParsedEnding: (element: ParsedElement) => ScoreEndingLine;
/**
 * Whether a bar ends at an element: at a bar line, but not at a dotted one,
 * which divides the bar on paper only, nor at one nobody sees.
 */
export declare const isDividingLine: ({ el_type, type, isDotted, decoration, }: ParsedElement) => boolean;
/**
 * Whether a rest is what a part that ends too early is filled up with, and none
 * of the score: a tie goes on over it. Put into the reading, it has no place in
 * the text, and the part has a note in front of it in its bar (`isWritten`).
 */
export declare const isFillingRest: ({ startChar }: ParsedElement, tune: string, isWritten: boolean) => boolean;
/** Whether each note is sharp, flat or natural, be it written at it or not. */
export declare const readScoreAccidentals: (parsed: ParsedTune, tune?: string) => Map<ParsedPitch, string>;
/**
 * Have every note say itself whether it is sharp, flat or natural, for a tune
 * that is to be played. `abcjs` goes by what it has played before: it adds a
 * tied note to the one it began as, accidental and all, and would sound the
 * last note of `^c4- | ^c2 c2` as if there was none; it ends an accidental at a
 * dotted line inside its bar; and one in the last bar of a voice without a bar
 * line would sound on in the next voice. A note with a sign over it learns what
 * those beside it are, for a trill. `tune` is the text it was read from.
 */
export declare function fitScoreTiedAccidentals(parsed: ParsedTune, tune?: string): void;
/** The signs of a key where the clef in front of them has them. */
export declare const placeKeySigns: (key: ParsedKey, { verticalPos }?: ParsedClef) => ParsedKey;
/** A sign written among the notes, as a staff would begin with it. */
export declare function toStaffSign(element: ParsedElement): ParsedElement;
/**
 * Have a line of music begin in the time that is written first in it: `abcjs`
 * puts `[M:3/4] …` at the end of the line before, and nowhere else.
 */
export declare function fitScoreLateMeters({ lines }: ParsedTune): void;
/**
 * Give a second part, after `&`, the changes of clef back that are written in
 * it. `abcjs` throws them away, once they have moved the notes behind them.
 */
export declare function fitScoreLostClefs({ lines }: ParsedTune, tune: string): void;
/** Those that only another part than the first has. */
export declare function listScorePartClefs(staff: ParsedStaff): ParsedElement[];
/** The clef a staff ends its line in, where that changes. */
export declare const findLastClef: (staff: ParsedStaff) => ParsedElement | undefined;
/**
 * Have a change of clef hold for all that is on a staff, from where it stands.
 * To `abcjs` a second part, or a second voice, begins in the clef the first one
 * ended its line in, and hears of none in the middle of it: its notes stand
 * where another clef has them.
 */
export declare function fitScorePartClefs({ lines }: ParsedTune): void;
/**
 * Where a score has the numbers of its bars printed, print those the editor
 * says. `abcjs` counts dotted lines, loses count where voices with endings take
 * turns, and writes a number behind the last bar of a line that has a second
 * part. Nor does it know of the lines that were broken after it had counted. A
 * pickup, which it counts, has the number 0: that is none, and not printed.
 */
export declare function fitScoreBarNumbers({ lines }: ParsedTune, tune: string): void;
/**
 * Where a line begins in a key with fewer signs, or others, than the line
 * before ended in, write naturals for those that go: on every staff, where
 * `abcjs` has them on the first of several at most. It also writes those of a
 * change among the notes once more on the next line, where nothing goes: they
 * are taken away. The natural of `K:D =c` is the key's own.
 */
export declare function fitScoreNaturals({ lines }: ParsedTune): void;
export {};
