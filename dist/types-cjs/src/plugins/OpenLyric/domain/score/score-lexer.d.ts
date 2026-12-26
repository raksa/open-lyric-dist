/**
 * Reads the body of an `ol:Score` fence — sheet music in ABC notation — into
 * typed lines and tokens.
 *
 * The core has its own small reader so it can check, highlight and transpose a
 * score by itself; the engraving library (abcjs) arrives only with the plugin
 * that draws it. What counts as valid here follows abcjs, not every corner of
 * the ABC standard, because a score that passes has to draw.
 *
 * The tokens of a music line cover it completely: joined, their texts are the
 * line again. Rewriting a score is therefore a map over its tokens.
 */
export type ScoreLineKind = 'blank'
/** `// …`, ABC's own `% …`, or a block the engraver draws nothing of. */
 | 'comment'
/** `%%score {RH | LH}` and the other `%%` settings. */
 | 'directive'
/** `K:G`, `M:6/8`, `V:RH clef=treble` … */
 | 'field'
/** `w:` — the words under the line above. */
 | 'lyrics'
/** Free text: a `%%begintext` block, or the lines `H:` runs on over. */
 | 'text' | 'music'
/** Nothing the engraver reads; {@link ScoreLine.problem} says why. */
 | 'unknown';
export type ScoreTokenType = 
/** `"^slowly"` — text placed around a note. */
'annotation'
/** `|`, `||`, `|:`, `:|2`, `[1` … */
 | 'bar'
/** `>` or `<` between two notes: one long, one short. */
 | 'broken'
/** `"Am7"`. */
 | 'chord-symbol' | 'comment'
/** A `\` at the end of the line: the next line carries on. */
 | 'continuation'
/** `!trill!`, `.`, `~` … */
 | 'decoration'
/** A field inside a music line: `[K:G]`, `[V:RH]`. */
 | 'field' | 'grace-end' | 'grace-start'
/** The `]` after notes struck together, with their shared length: `]6`. */
 | 'group-end' | 'group-start'
/** A lone `!`: start a new line of music here. */
 | 'linebreak' | 'note'
/** `&` — back to the start of the bar, for a second part in it. */
 | 'overlay' | 'rest' | 'slur' | 'space' | 'tie'
/** `(3` — three notes in the time of two. */
 | 'tuplet' | 'unknown';
export interface ScoreToken {
    type: ScoreTokenType;
    /** The token exactly as written. */
    text: string;
    /** 0-based offset of the token in its line. */
    start: number;
    /** Why the token cannot be read, when it cannot. */
    problem?: string;
    /** What to write in its place, when there is one answer; may be ''. */
    fix?: string;
    /** Where the problem, and what the fix replaces, begins in front of it. */
    problemStart?: number;
    /**
     * With a problem and no fix: whether it can be taken out for somebody who
     * asks for that. It says nothing here, but may have been meant to: a chord
     * symbol without its quotes, or a sharp.
     */
    isRemovable?: boolean;
    /**
     * With a problem: whether the engraver passes over the token alone, and so
     * reads every note around it for as long as it is written.
     */
    isPassedOver?: boolean;
    /** Note: `^`, `^^`, `_`, `__`, `=`, `^/`, `_/`, or empty. */
    accidental?: string;
    /** Note or rest: the letter it is written with. */
    letter?: string;
    /** Note: its `,` and `'` marks. */
    octave?: string;
    /** Note, rest or group end: the length as written (`2`, `/2`, `3/2`). */
    length?: string;
    /** Bar: the bar line without its ending number. */
    symbol?: string;
    /** Bar: the ending it opens (`1`, `1,3`, `"last time"`), or empty. */
    ending?: string;
    /**
     * Bar: whether the ending over the bar in front stops at it, though it is a
     * thin line: `| [|]`.
     */
    endsEnding?: boolean;
    /** Tuplet: `p` notes in the time of `q`, for the next `r` notes. */
    tuplet?: {
        p: number;
        q: number;
        r: number;
        hasOwnTime: boolean;
    };
    /** Field: its letter and value. */
    field?: {
        name: string;
        value: string;
    };
    /** Chord symbol or annotation: the text between the quotes. */
    value?: string;
}
export interface ScoreLine {
    kind: ScoreLineKind;
    text: string;
    /** How many blanks the line starts with; a token's `start` counts them. */
    indent: number;
    /** Field or lyrics line: the letter before the colon. */
    field?: {
        name: string;
        value: string;
    };
    /** Music line: every character, in order. */
    tokens: ScoreToken[];
    problem?: string;
    /** What to write in its place, when there is one answer; may be ''. */
    fix?: string;
    /** With a problem and no fix: whether it can go, as a token can. */
    isRemovable?: boolean;
}
/**
 * Where a line of music needs a blank to be read as one: in front of the colon
 * of `Z:|`, a rest and the end of a repeat, which is the field `Z:` otherwise.
 * -1 where it needs none.
 */
export declare const findScoreLineGap: (text: string) => number;
/** A line of music with that blank, where it needs one. */
export declare function keepScoreLineMusic(text: string): string;
/** A line without the remark at its end, and the blanks in front of that. */
export declare const cutScoreRemark: (text: string) => string;
/** The `!name!` decorations abcjs draws. */
export declare const SCORE_DECORATIONS: ReadonlySet<string>;
/** The name of `!fermata!`; `!^fermata!` asks for it above the staff. */
export declare const readDecorationName: (text: string) => string;
/**
 * Whether a sign says how a note is played — an accent, a trill, a finger —
 * and so says nothing at a rest. `macros` are the letters a score gives a
 * meaning of its own.
 */
export declare function isScoreNoteSign(text: string, macros?: ReadonlyMap<string, string>): boolean;
/**
 * Whether a sign goes where its note goes: how it is played, and the colour of
 * its head, which a rest can have as well.
 */
export declare const isScoreNotesOwnSign: (text: string, macros?: ReadonlyMap<string, string>) => boolean;
/**
 * The tokens of one music line. `macros` are the letters the score's `U:`
 * lines define as decorations.
 */
export declare function tokenizeScoreMusic(line: string, macros?: ReadonlySet<string>): ScoreToken[];
/**
 * Whether the tie at `index` can be dotted: the engraver reads `.-` only with
 * a single note right behind it, or a slur that begins there.
 */
export declare function canDotScoreTie(tokens: readonly ScoreToken[], index: number): boolean;
/** The letters the `U:` lines of a score give a meaning of their own. */
export declare const readScoreMacros: (lines: readonly Pick<ScoreLine, "field">[]) => ReadonlyMap<string, string>;
/** The name a `V:` field gives. */
export declare const readScoreVoiceId: (value?: string) => string;
/** The voice the music is in at the end of a line. */
export declare function findScoreVoiceAtEnd(lines: readonly ScoreLine[], index: number): string;
/**
 * The line of music that is drawn as one with the line `index`, which ends
 * with a `\`. `null` for a line without one, and where it joins nothing: at
 * the end of the score, in front of another voice, and where something stands
 * between the two that has no place inside a line of music, such as a title.
 */
export declare function findContinuedScoreLine(lines: readonly ScoreLine[], index: number): number | null;
/** A line of music as an edit leaves it, without the `\` it ended with. */
export declare function cutScoreContinuation({ text, tokens }: ScoreLine, edited?: string): string;
/** Read a whole score body, one {@link ScoreLine} per source line. */
export declare function parseScoreLines(sourceLines: readonly string[]): ScoreLine[];
