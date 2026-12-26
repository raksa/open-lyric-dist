/**
 * The texts of a score that are set in a font of their own, each by the `%%`
 * line that says it, and what they look like while no line does. A size is in
 * points: 12 is that of the text around the score.
 */
export interface ScoreTextFont {
    /** The name of the line: `%%titlefont 18`. */
    directive: string;
    size: number;
    isBold: boolean;
    isItalic: boolean;
    /**
     * Whether the engraver can draw a box around it: one that is seen, and that
     * goes around all of its lines.
     */
    canHaveBox: boolean;
    /**
     * What a line holds for. `score`: for all of it, wherever it stands.
     * `header`: for all of it, and only in front of the key. `music`: for what
     * comes after it.
     */
    reach: 'score' | 'header' | 'music';
}
export declare const SCORE_TEXT_FONTS: {
    readonly title: ScoreTextFont;
    /** Every title after the first, those inside the music too. */
    readonly subtitle: ScoreTextFont;
    /** Composer, author and origin. */
    readonly names: ScoreTextFont;
    readonly rhythm: ScoreTextFont;
    readonly tempo: ScoreTextFont;
    /** Over the bars, and the order they are played in. `%%partsbox` boxes them. */
    readonly labels: ScoreTextFont;
    readonly chords: ScoreTextFont;
    /** By a note, and what is said in words of how to go on: `D.C.` */
    readonly texts: ScoreTextFont;
    readonly words: ScoreTextFont;
    readonly voices: ScoreTextFont;
    readonly numbers: ScoreTextFont;
    readonly endings: ScoreTextFont;
    readonly tuplets: ScoreTextFont;
    /** Between two lines of music. */
    readonly lines: ScoreTextFont;
    /** `W:`, under the music. */
    readonly verses: ScoreTextFont;
    /** Under the music: the book, the source, the notes, the history. */
    readonly endnotes: ScoreTextFont;
};
export type ScoreTextKind = keyof typeof SCORE_TEXT_FONTS;
