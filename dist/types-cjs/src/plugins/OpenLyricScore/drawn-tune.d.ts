/**
 * What `abcjs` keeps of a tune it has drawn: which element of the picture is
 * which note, and what hangs on it. None of this is part of what it promises,
 * so it is described here alone, and `draw-score.test.ts` and
 * `drawn-signs.test.ts` hold it to what the engraver does.
 */
/** A note, a rest, a bar line, a clef …: one thing in a line of music. */
export type DrawnElement = {
    startChar?: number;
    /** A clef written inside a line is one of the things drawn in it. */
    el_type?: string;
    verticalPos?: number;
    /** Its lowest head, as the staff counts: from there a text's own place is. */
    minpitch?: number;
    rest?: {
        type?: string;
    };
    /** What the clef does there that another part has: see `fitScorePartClefs`. */
    clefOffset?: number;
    /** Of a bar line that is to be dotted: see `fitScoreDottedLines`. */
    isDotted?: boolean;
    /** A line or space, as the staff counts them, and its step above middle C. */
    pitches?: {
        pitch?: number;
        verticalPos?: number;
        startTie?: object;
        endTie?: boolean;
    }[];
    /** The same of the grace notes in front of it. */
    gracenotes?: {
        pitch?: number;
        verticalPos?: number;
    }[];
    /** Where what is drawn beside it goes. */
    positioning?: {
        chordPosition?: string;
        ornamentPosition?: string;
    };
    /** The texts by it: those on one side are one, line under line. */
    chord?: {
        name: string | {
            text: string;
        }[];
        position?: string | null;
        /** The place it has of its own, where it stands in no row. */
        rel_position?: {
            x: number;
            y: number;
        };
        /** The same, for as long as the text is held: see `holdPlacedTexts`. */
        place?: {
            x: number;
            y: number;
        };
    }[];
    abselem?: DrawnGroup;
};
/** All that is drawn for one element. */
export type DrawnGroup = {
    type?: string;
    /** It has its place, and nothing is drawn there. */
    invisible?: boolean;
    /** How long it sounds, in whole notes. */
    duration?: number;
    x?: number;
    w?: number;
    /** What it keeps free behind it. */
    minspacing?: number;
    /** How far it reaches out to the left, below nothing: room for signs. */
    extraw?: number;
    abcelem?: DrawnElement;
    elemset?: (Element | null | undefined)[];
    children?: DrawnPart[];
    /** Its note heads; of a rest, the rest itself. */
    heads?: DrawnPart[];
    /** What is drawn in front of it: grace notes and accidentals. */
    extra?: DrawnPart[];
    /** How far up and down it goes, in lines and spaces. */
    top?: number;
    bottom?: number;
    beam?: DrawnBeam;
};
/** What holds notes together, once it has its place: the main one is first. */
export type DrawnBeam = {
    stemsUp?: boolean;
    beams?: {
        startX: number;
        startY: number;
        endX: number;
        endY: number;
    }[];
};
/** A sign of the music font, or a text, that is part of a note. */
export type DrawnPart = {
    type?: string;
    /** Its name in the font: `noteheads.quarter`, `accidentals.sharp`. */
    c?: string | null;
    x?: number;
    /** Its place in its note, which `x` is made of. */
    dx?: number;
    /** The room it takes, and how wide it is, which is not the same of a text. */
    w?: number;
    realWidth?: number;
    pitch?: number;
    /** How far up and down it goes, as `pitch` counts. */
    top?: number;
    bottom?: number;
    scalex?: number;
    /** `ornament` for what piles up at a note. */
    klass?: string;
    /** Of a text: whether it ends at `x`, begins there or has its middle there. */
    anchor?: string;
    /** Of a head: which way its stem goes, once that is known. */
    stemDir?: string;
    graphelem?: Element;
    parent?: DrawnGroup;
    /**
     * Of a text: `above`, `below`, `left`, `right`, or `relative`, its own. Of an
     * ornament: `below` where it is under its note.
     */
    position?: string;
    /** Of a text: it stands at its height, and does not hang from it. */
    centerVertically?: boolean;
    /** How far a text was moved once it was drawn: see `spreadDrawnTexts`. */
    moved?: {
        right: number;
        down: number;
    };
    /** Of a text: what it is set in, in pixels. */
    dim?: {
        font: {
            size: number;
            padding: number;
            box?: boolean;
        };
    };
    /** Of one over or under the staff: its line there, counted from the top. */
    lane?: number;
    chordHeightAbove?: number;
    chordHeightBelow?: number;
    /** Of the words, the same. */
    lyricHeightAbove?: number;
    lyricHeightBelow?: number;
};
/** What is drawn from one note to another, or after them: a slur, a dynamic. */
export type DrawnSpan = {
    type?: string;
    elemset?: (Element | null | undefined)[];
    /** A head for a curve or a tuplet, a line for an ending, else a whole note. */
    anchor1?: (DrawnPart & DrawnGroup) | null;
    anchor2?: (DrawnPart & DrawnGroup) | null;
    /** Of a dynamic, its note and its letters. */
    anchor?: DrawnGroup;
    dec?: string;
    /** Of a hairpin: `<` or `>`. */
    dir?: string;
    /** A slur the engraver draws from grace notes by itself. */
    isGrace?: boolean;
    /** The little curve of a slide. */
    fixedY?: boolean;
    /**
     * Of a curve: the place of its voice on the staff, which says on what side
     * of the notes it is drawn; `-1` for a voice alone, where the stems say it.
     */
    voiceNumber?: number;
    /** The heads a slur passes over. */
    internalNotes?: DrawnPart[];
    /** Those of a tuplet between its first and its last. */
    middleElems?: (DrawnPart | null | undefined)[];
};
export type DrawnVoice = {
    /** Its place on its staff, counted from 0, and how many there are there. */
    voicenumber?: number;
    voicetotal?: number;
    children?: DrawnGroup[];
    beams?: unknown[];
    /** Between them, a `bar` says where the next bar begins. */
    otherchildren?: (DrawnSpan | 'bar')[];
    /** It shares its staff with another, which is drawn with that one. */
    duplicate?: boolean;
    staff?: DrawnStaff;
    /** How far it goes up and down, and how it is told of a note that does. */
    top?: number;
    bottom?: number;
    adjustRange?: (note: DrawnGroup) => void;
    /** Told how wide its line is. */
    setWidth?: (width: number) => void;
};
/** How many rows of texts there are over a staff, and under it. */
export type DrawnTextRows = Record<'above' | 'below', number>;
/** A staff of a line of music. */
export type DrawnStaff = {
    absoluteY?: number;
    bottomLine?: number;
    /** How far up and down its music goes, once it is laid out. */
    top?: number;
    bottom?: number;
    /** Which of the voices of the line are on it. */
    voices?: number[];
    /** What is over and under its music, and the height of each. */
    specialY?: {
        chordLines?: DrawnTextRows;
        lyricHeightAbove?: number;
        lyricHeightBelow?: number;
    };
};
/** What the engraver keeps of a line of music once it is laid out. */
export type DrawnLine = {
    staff?: {
        clef?: {
            verticalPos?: number;
        };
        voices?: DrawnElement[][];
    }[];
    staffGroup?: {
        staffs?: DrawnStaff[];
        voices?: DrawnVoice[];
    };
    /** A line that is no music: a title, text, a rule. */
    subtitle?: {
        startChar?: number;
    };
    /** The text or its pieces; in none, it is the space over a title. */
    text?: {
        length?: number;
    };
    separator?: {
        startChar?: number;
    };
    /** Nothing drawn: what comes next begins a new page. */
    newpage?: number;
    nonMusic?: DrawnRows;
};
export type DrawnRows = {
    rows?: DrawnRow[];
};
export type DrawnRow = {
    text?: string;
    /** How far down it goes to the next one. */
    move?: number;
    phrases?: unknown[];
    separator?: number;
};
/** What the engraver prints over and under the music, by its own names. */
export type DrawnMetaText = Partial<Record<'title' | 'rhythm' | 'origin' | 'composer' | 'author' | 'partOrder' | 'unalignedWords' | 'book' | 'source' | 'discography' | 'notes' | 'transcription' | 'history' | 'abc-copyright' | 'abc-creator' | 'abc-edited-by', string | unknown[]>>;
export type DrawnTune = {
    lines: DrawnLine[];
    topText?: DrawnRows;
    bottomText?: DrawnRows;
    metaText?: DrawnMetaText;
};
