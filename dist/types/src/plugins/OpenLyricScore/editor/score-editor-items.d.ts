import { type ScoreHeading } from '../../OpenLyric/domain/score/score-edit-fields.js';
import { type ScoreOuterBeams } from '../../OpenLyric/domain/score/score-edit-beams.js';
import { type ScoreLook } from '../../OpenLyric/domain/score/score-edit-page.js';
import { type ScoreSided } from '../../OpenLyric/domain/score/score-edit-sides.js';
import { type ScoreDistance, type ScoreParting } from '../../OpenLyric/domain/score/score-edit-spacing.js';
import { type ScoreVoiceSetting } from '../../OpenLyric/domain/score/score-edit-voices.js';
import type { ScoreStaffTie } from '../../OpenLyric/domain/score/score-staves.js';
import type { ScoreTempo } from '../../OpenLyric/domain/score/score-tempo.js';
import { type ScoreWordSign } from '../../OpenLyric/domain/score/score-edit-words.js';
import { type ScoreMark } from '../../OpenLyric/domain/score/score-edit-marks.js';
import { type ScoreKeyWay } from '../../OpenLyric/domain/score/score-edit-transpose.js';
import type { Fraction } from '../../OpenLyric/domain/score/score-time.js';
import type { ScoreEditorSession } from './ScoreEditorSession.js';
/**
 * What the toolbar and the palettes of the score editor offer, as data: each
 * thing with its name, what it shows, and what it does to the score — one of
 * the edits of the notation core, made on what is selected.
 */
/** A picture of a sign, cut out of a tune the engraver draws (`score-glyphs.ts`). */
export interface ScoreGlyphSpec {
    tune: string;
    /** What of the drawing the picture shows. */
    show: string;
    /** What it is as wide as, and as high as, where that is not all it shows. */
    frameX?: string;
    frameY?: string;
    /**
     * It is a sign by itself, which is shown larger than on a score, the smaller
     * it is there: a dot would hardly be seen on a button.
     */
    isEnlarged?: boolean;
    /** What of it are bar lines to be dotted, which the engraver knows none of. */
    dotted?: string;
}
export type ScoreEditorCommand = {
    type: 'clef';
    clef: string;
}
/**
 * No key: the score takes the song's again, or the change at the bar goes.
 * With a `way`, the notes move with the key; without, they keep their sound.
 * With `isStaffAlone`, the other staves keep the key they are in.
 */
 | {
    type: 'key';
    key: string;
    way?: ScoreKeyWay;
    isStaffAlone?: boolean;
}
/**
 * One letter of the key signature, by its step above C: sharp (1), natural
 * (0) or flat (-1), whatever key that makes. The notes keep their sound.
 */
 | {
    type: 'key-sign';
    step: number;
    alteration: number;
    isStaffAlone?: boolean;
}
/**
 * The same for the time; the bar lines are set by what it is then. `null` is
 * an emptied box: what is written at the bar goes, if anything is.
 */
 | {
    type: 'time';
    time: string | null;
    isStaffAlone?: boolean;
}
/** As it is written, or as its boxes have it: what those say nothing of stays. */
 | {
    type: 'tempo';
    tempo: string | ScoreTempo;
} | {
    type: 'mark';
    mark: ScoreMark;
} | {
    type: 'span';
    open: ScoreMark;
    close: ScoreMark;
} | {
    type: 'bar-line';
    symbol: string;
}
/** The one inside a bar, which it parts for the eye alone. */
 | {
    type: 'dotted-line';
} | {
    type: 'repeat';
    side: 'start' | 'end';
} | {
    type: 'ending';
    ending: string;
}
/** So many bars; as many as are selected, if it is not said. */
 | {
    type: 'insert-bar';
    where: 'before' | 'after';
    count?: number;
} | {
    type: 'delete-bars';
}
/** A bar line in front of the selected note, in every voice. */
 | {
    type: 'split-bar';
}
/** The bar line after the selected bar goes. */
 | {
    type: 'join-bars';
}
/** Write in a part of the bar that sounds together with the first. */
 | {
    type: 'part';
    part: number;
}
/**
 * Go to the next beat (`1`), or the one before, also inside a long note: a
 * chord symbol, a text or a dynamic can be put on it.
 */
 | {
    type: 'beat';
    direction: 1 | -1;
}
/** Take the part of what is selected out of its bars. */
 | {
    type: 'remove-part';
}
/** The upper part of the selected bars becomes the lower one. */
 | {
    type: 'swap-parts';
}
/** A label over the selected note: `Refrain`, `A`. */
 | {
    type: 'label';
    text: string;
}
/** What stands over the score, or is printed under it, a line each. */
 | {
    type: 'heading';
    heading: ScoreHeading;
    text: string;
}
/** Rests that take their time and are not drawn, or drawn again. */
 | {
    type: 'hide-rests';
}
/** Write a rest of several bars out, bar by bar. */
 | {
    type: 'write-out-rests';
}
/** Make one rest of the empty bars around the selected one. */
 | {
    type: 'gather-rests';
}
/** How many bars the selected rest of several bars is. */
 | {
    type: 'rest-bars';
    count: number;
}
/** How long the pickup is the score begins with; `null` for none. */
 | {
    type: 'pickup';
    length: Fraction | null;
}
/** From the selected bar on; in the whole score with nothing selected. */
 | {
    type: 'rebar';
}
/** Take the time of what is selected out of its bars: they get shorter. */
 | {
    type: 'remove-time';
}
/** Put a rest of the note value in front of what is selected. */
 | {
    type: 'insert-time';
} | {
    type: 'line-break';
} | {
    type: 'line-here';
} | {
    type: 'add-voice';
    clef: string;
} | {
    type: 'remove-voice';
}
/** Put the voice on the staff above its own, or on one of its own again. */
 | {
    type: 'shared-staff';
}
/**
 * Hold the staff of the voice to the one above it, or with `isAll` every
 * staff to the next: one brace, one bracket, or bar lines that run through.
 * Asked of staves that are held that way, it parts them.
 */
 | {
    type: 'staff-tie';
    tie: ScoreStaffTie;
    isAll: boolean;
}
/** Move the voice, and its staff, up (-1) or down (1). */
 | {
    type: 'move-voice';
    step: -1 | 1;
}
/**
 * Something the score says of the voice: its name, which way its stems
 * point. No value takes it away; so does `isToggle`, where it is so already.
 */
 | {
    type: 'voice-setting';
    setting: ScoreVoiceSetting;
    value: string;
    isToggle?: boolean;
}
/** Draw the voice in a colour of its own; an empty one is the usual colour. */
 | {
    type: 'voice-color';
    color: string;
}
/** Room in front of what is selected, or a step less of it. */
 | {
    type: 'room';
    isMore: boolean;
}
/** Every how many bars their number is shown: 0 at each line, `null` never. */
 | {
    type: 'bar-numbers';
    every: number | null;
}
/** Write the music in lines of so many bars, as it is typed. */
 | {
    type: 'bars-in-line';
    count: string;
}
/** The number of the first bar, as it is typed; empty for 1. */
 | {
    type: 'first-bar';
    number: string;
}
/** How the whole score looks. */
 | {
    type: 'look';
    look: ScoreLook;
}
/** Keep the lines of music, or the staves of one, a step further apart. */
 | {
    type: 'distance';
    distance: ScoreDistance;
    isMore: boolean;
}
/**
 * Have the words of the voice, or its signs, change over to the other side
 * of its staff. The button is on while they are on the side it names.
 */
 | {
    type: 'side';
    what: ScoreSided;
    isAbove: boolean;
}
/** Lines of text over the line of music of what is selected. */
 | {
    type: 'text-lines';
    text: string;
    isCentered: boolean;
}
/** Take the verse that is shown away, under every line of the voice. */
 | {
    type: 'remove-verse';
}
/** What is typed at a word to hold it, to part it, to keep the next one with it. */
 | {
    type: 'word-sign';
    sign: ScoreWordSign;
}
/**
 * Move the words from the selected note on by one note, over the ends of the
 * lines: from the first one with nothing selected.
 */
 | {
    type: 'move-words';
    step: 1 | -1;
    isEveryVerse: boolean;
}
/** A step more space over the line of music of what is selected, or less. */
 | {
    type: 'space-over';
    isMore: boolean;
}
/** A line across over it, or a new page that begins with it. */
 | {
    type: 'parting';
    parting: ScoreParting;
} | {
    type: 'tie';
} | {
    type: 'slur';
}
/** Draw the ties and slurs that begin here dotted, or through again. */
 | {
    type: 'dotted-curves';
}
/** Take off all slurs that begin and end in what is selected. */
 | {
    type: 'remove-slurs';
}
/** Take off all that says how the notes are played. */
 | {
    type: 'remove-signs';
}
/** Take the chord symbols off what is selected. */
 | {
    type: 'remove-chords';
}
/** In semitones: a quarter tone up is 0.5. */
 | {
    type: 'accidental';
    alteration: number;
}
/** Give the notes the other name of their sound. */
 | {
    type: 'respell';
}
/** Put the chosen notes under one beam, or part them. */
 | {
    type: 'beam';
}
/** In the bars of what is selected; in every bar with nothing selected. */
 | {
    type: 'beam-by-beat';
}
/** Break the inner beams at the chosen notes; `outer` of them go on. */
 | {
    type: 'inner-beams';
    outer: ScoreOuterBeams;
}
/** Write a slash for each beat of the bars of what is selected. */
 | {
    type: 'slashes';
}
/** Draw quarter notes without stems, or with them again. */
 | {
    type: 'stemless';
}
/** Write the next notes as grace notes, or as notes again. */
 | {
    type: 'grace';
}
/** Grace notes after a note: the turn a trill ends with. */
 | {
    type: 'graces-after';
}
/** Give the notes there are other pitches one by one, or write new ones. */
 | {
    type: 'repitch';
} | {
    type: 'remove-graces';
}
/** A stroke through the grace notes: short ones, that take no time. */
 | {
    type: 'slash-graces';
}
/**
 * `0` turns a tuplet back into one note. `time` says in the time of how many
 * notes it is, where that is not the usual one.
 */
 | {
    type: 'tuplet';
    count: number;
    time?: number;
}
/** Strike a note so many steps above each selected one, or below. */
 | {
    type: 'interval';
    steps: number;
}
/** Write the selected notes once more, after themselves. */
 | {
    type: 'repeat-notes';
}
/** All that is in the bars of what is selected, in its voices. */
 | {
    type: 'select-bars';
}
/** Every note and rest of the voice, or of every voice there is. */
 | {
    type: 'select-all';
    isEveryVoice: boolean;
}
/** Write what was copied, every note so many times as long. */
 | {
    type: 'paste';
    scale: Fraction;
}
/** Write the chord symbols of what was copied over the notes that are there. */
 | {
    type: 'paste-chords';
};
export interface ScoreEditorItem {
    id: string;
    /** Its name: the tooltip, and what a screen reader says. */
    label: string;
    /** What the button shows where no picture can be drawn. */
    text: string;
    glyph?: ScoreGlyphSpec;
    command: ScoreEditorCommand;
}
export interface ScoreEditorPalette {
    id: string;
    label: string;
    items: ScoreEditorItem[];
}
/** A note or a rest by itself. */
export declare const noteGlyph: (music: string) => ScoreGlyphSpec;
/** The accidental in front of a note, by itself. */
export declare const accidentalGlyph: (accidental: string) => ScoreGlyphSpec;
/** The note values of the toolbar, the longest first. */
export declare const SCORE_VALUE_ITEMS: readonly {
    id: string;
    label: string;
    text: string;
    glyph: ScoreGlyphSpec;
}[];
/** The accidentals of the toolbar, by what they do to a note in semitones. */
export declare const SCORE_ACCIDENTAL_ITEMS: readonly {
    alteration: number;
    label: string;
    text: string;
    glyph: ScoreGlyphSpec;
}[];
/** The tuplets of the toolbar. */
export declare const SCORE_TUPLET_ITEMS: readonly {
    count: number;
    label: string;
}[];
/** The keys by their signature: sharps, then flats; each major with its minor. */
export declare const SCORE_KEYS: readonly (readonly [major: string, minor: string])[];
/** The modes by how many fifths their tonic is above that of the major key. */
export declare const SCORE_MODES: readonly (readonly [
    value: string,
    label: string,
    fifths: number
])[];
export declare const SCORE_EDITOR_PALETTES: readonly ScoreEditorPalette[];
/**
 * What a sign on a note is called, as the button that puts it there says:
 * `!trill!` is `Trill`. One without a button is only a sign.
 */
export declare function nameScoreMark(text: string): string;
/**
 * The button that puts a sign on a note, by any of the names the notation has
 * for the sign, and the palette the button is in.
 */
export declare function findScoreMarkItem(names: readonly string[]): {
    palette: string;
    item: ScoreEditorItem;
} | null;
/** The button for an accidental, by what it does to a note, in semitones. */
export declare const findScoreAccidentalItem: (alteration: number | undefined) => ScoreEditorItem | null;
/** Every item the palettes offer, by its id. */
export declare function findScoreEditorItem(id: string): ScoreEditorItem | null;
/**
 * What else a thing is called, by whoever knows it from another program or
 * from a book: the search of the palettes finds it by these, too. The boxes
 * are here by their role.
 */
export declare const SCORE_OTHER_NAMES: Readonly<Record<string, string>>;
/**
 * Do what an item of the toolbar or of a palette stands for, to what is
 * selected. What cannot be done is said in the status line.
 */
export declare function runScoreEditorCommand(session: ScoreEditorSession, command: ScoreEditorCommand): boolean;
