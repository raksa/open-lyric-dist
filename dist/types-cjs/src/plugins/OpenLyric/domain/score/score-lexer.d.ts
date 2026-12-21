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
/** `// …`, or ABC's own `% …`. */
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
}
/** The `!name!` decorations abcjs draws. */
export declare const SCORE_DECORATIONS: ReadonlySet<string>;
/**
 * The tokens of one music line. `macros` are the letters the score's `U:`
 * lines define as decorations.
 */
export declare function tokenizeScoreMusic(line: string, macros?: ReadonlySet<string>): ScoreToken[];
/** Read a whole score body, one {@link ScoreLine} per source line. */
export declare function parseScoreLines(sourceLines: readonly string[]): ScoreLine[];
