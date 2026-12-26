import { type ScoreSign } from '../../OpenLyric/domain/score/score-edit-signs.js';
import type { ScoreTextPoint } from '../../OpenLyric/domain/score/score-edit-text-places.js';
import { type ScoreMeantNotes } from '../../OpenLyric/domain/score/score-edit.js';
import { type ScoreEvent, type ScoreWalk } from '../../OpenLyric/domain/score/score-walk.js';
import { type ScorePaperSign } from './score-paper-signs.js';
/**
 * The paper of the score editor: the staves, drawn by the pipeline the
 * preview and the exports draw with (`composeScore` → `drawScore`), and what
 * the editor shows on them — the selection, the place of the next note, a
 * note that follows the pointer, and the place playback has come to.
 *
 * It knows which drawn note is which event of the score's reading, and which
 * event, line and space a point of the page means. It changes nothing.
 */
/** What a point of the page means on the score. */
export interface ScorePaperPick {
    /** The staff the point is on, among the staves of the drawing. */
    staff: number;
    /** The line or space of that staff, in steps above middle C. */
    step: number;
    /** The event of that staff nearest to the point; `null` for none. */
    event: number | null;
    /** One note of it, where it is a group of notes and the point is at one. */
    note: number | null;
    /** The grace note in front of it the point is at. */
    grace: number | null;
    /** Whether the point is on the event, not just nearest to it. */
    isHit: boolean;
    /**
     * How many lines and spaces it is from the nearest note of the event, or
     * from the grace note that is meant; 0 on anything that is drawn of it.
     */
    away: number;
}
/** Which of the notes at a point is meant, where it could be several. */
export interface ScorePickOptions {
    /** Only these are meant. */
    accepts?: (event: ScoreEvent) => boolean;
    /** What the page has there: a note that is pressed by its stem is that note. */
    target?: EventTarget | null;
    /** Of what lies in one place, the one that is selected comes first … */
    selected?: number | null;
    /** … or, where that place is pressed again, the one after it … */
    isAgain?: boolean;
    /** … and with none of them selected, the one of this voice. */
    voice?: string;
}
/** Where a note is shown that is not written yet. */
export interface ScoreGhostPlace {
    staff: number;
    /** Its line or space, in steps above middle C. */
    step: number;
    /**
     * The event it goes over; `null` behind the last thing of `voice`. A bar
     * line is one it goes in front of.
     */
    event: number | null;
    voice?: string;
    /** Instead of the event, one of the grace notes in front of it. */
    grace?: number | null;
}
/** One thing on the paper the keys can go to: an event, or something at one. */
export type ScorePaperStop = {
    event: number;
} | {
    sign: ScoreSign;
};
/** What is to be brought into sight; see {@link ScorePaper.reveal}. */
export interface ScoreRevealOptions {
    /** What is written on the score, where that is meant, and not an event. */
    sign?: ScoreSign | null;
    /** Whose last note is meant, where no event is. */
    voice?: string;
    /** It was pressed: it is seen, and is not to move. */
    isPressed?: boolean;
}
/** A box on the page, in its pixels. */
export interface ScorePaperBox {
    left: number;
    right: number;
    /** The top line and the bottom line of the staff. */
    top: number;
    bottom: number;
    /** How far apart a line and the space next to it are drawn. */
    step: number;
}
export declare class ScorePaper {
    #private;
    /** What the staves are drawn in; its place on the page is where they are. */
    readonly element: HTMLElement;
    constructor(element: HTMLElement);
    /** The tune that is drawn, as a player takes it; empty while there is none. */
    get tune(): string;
    get isDrawn(): boolean;
    /** Load what drawing needs: the engraver, and the faces the words are set in. */
    prepare(walk: ScoreWalk): Promise<void>;
    /**
     * Draw the score as it is read now. Where that fails, the last drawing
     * stays and a line says so. `zoom` sets the notes larger or smaller.
     */
    draw(walk: ScoreWalk, zoom?: number): boolean;
    /**
     * What a point of the page means: the staff it is on, the line or space,
     * and the event there, or the nearest one of that staff. `null` for a point
     * on no staff. A head comes first, whatever is drawn over it, however far off
     * the staff; then what is pressed itself: the stem of a note means that note.
     */
    pick(pageX: number, pageY: number, { accepts, target, selected, isAgain, voice, }?: ScorePickOptions): ScorePaperPick | null;
    /**
     * The note or rest a point means while notes are written: the nearest one of
     * `path`, on whose staff it is, in the bar the point is in. Rests that are not
     * drawn are there to be written over, too. On the staff of another voice, one
     * of that voice.
     */
    pickTimed(pageX: number, pageY: number, path: readonly number[], target?: EventTarget | null): ScorePaperPick | null;
    /**
     * How many lines and spaces up a point is from another one, for a note that
     * is moved with the pointer: also beyond the reach of its staff.
     */
    countSteps(staff: number, fromY: number, toY: number): number;
    /**
     * The line or space a point means behind the last thing of a voice, where
     * the tune goes on when more is written; `null` for any other point.
     * On a staff that `voice` does not end on, it is the voice that does.
     */
    pickEnd(pageX: number, pageY: number, voice: string): {
        staff: number;
        step: number;
        voice: string;
    } | null;
    /**
     * The same in front of one of these bar lines, behind the last thing of its
     * bar: where the next note goes while the bar is too short. `null` for any
     * other point. On the staff of `voice` it is a line of that voice.
     */
    pickFree(pageX: number, pageY: number, lines: readonly number[], { voice, target }: {
        voice: string;
        target?: EventTarget | null;
    }): ScorePaperPick | null;
    /**
     * A note or rest of the bar a point is in, for a point on the lines of a
     * staff; of `voice`, where that one is on the staff.
     */
    pickBar(pageX: number, pageY: number, voice: string): number | null;
    /** The notes and rests that are inside a box of the page. */
    listInside({ left, right, top, bottom, }: Record<'left' | 'right' | 'top' | 'bottom', number>): number[];
    /**
     * The sign a point of the page is on, where `target` is what the page has
     * there; `null` for a note, and for a place with nothing at it. With
     * `isExact`, only what is pressed itself counts, and the place of a clef, a
     * key or a time, where no note can stand. A finger is less exact near an
     * accidental.
     */
    signAt(target: EventTarget | null, pageX: number, pageY: number, { isExact, isFinger }?: {
        isExact?: boolean | undefined;
        isFinger?: boolean | undefined;
    }): ScorePaperSign | null;
    /**
     * What the keys come to next (`1`) or came from (`-1`), of all there is on
     * the paper: the notes of the voice, one after the other, and behind each
     * what hangs on it; the title and what else stands over the score in front
     * of the first of them, and what is printed under it behind the last.
     */
    findNext({ event, sign, voice, }: {
        event: number | null;
        sign: ScoreSign | null;
        voice: string;
    }, direction: 1 | -1): ScorePaperStop | null;
    /**
     * The first (`-1`) or the last note or rest its voice has in the line of
     * music an event is drawn in.
     */
    findLineEdge(index: number, direction: 1 | -1): number | null;
    /** Where a sign is drawn on the page; `null` for one that is not. */
    readSignBox(sign: ScoreSign): {
        left: number;
        top: number;
        width: number;
        height: number;
    } | null;
    /**
     * Where the word of a verse stands under a note, or will: one that is not
     * there yet goes on the line of the others.
     */
    readWordBox(index: number, verse?: number): {
        left: number;
        top: number;
        width: number;
        height: number;
    } | null;
    /** Where a line of a text by a note is, as `"@x,y text"` says it. */
    readTextPoint(sign: ScoreSign): ScoreTextPoint | null;
    /**
     * Show the lines of a text so many pixels of the page from where they are,
     * and say how many points that is. `null` has them back where they were.
     */
    dragText(lines: readonly ScoreSign[], by: {
        right: number;
        down: number;
    } | null): ScoreTextPoint | null;
    /**
     * Mark the selected events, with a ground behind them: of notes struck
     * together `only` those that are meant, and with `grace` one grace note
     * instead of the note it leads to. With `sign`, it is that word, slur or
     * title alone that is selected, not its note.
     */
    showSelection(indexes: readonly number[], only?: ScoreMeantNotes, grace?: number | null, sign?: ScoreSign | null): void;
    /**
     * Show where the next note goes: over an event, or — `null` — after the
     * last note of `voice`; with `isInFront`, in front of the bar line it is.
     * `false` hides it.
     */
    showCursor(index: number | null | false, voice?: string, { isInFront }?: {
        isInFront?: boolean | undefined;
    }): void;
    /** Show a note that is not written yet; `null` hides it. */
    showGhost(at: ScoreGhostPlace | null, isRest?: boolean): void;
    /** Show a box that is drawn around notes, by its sides on the page. */
    showFrame(box: Record<'left' | 'right' | 'top' | 'bottom', number> | null): void;
    /**
     * Show what sounds: the notes written at these places of the tune, and a
     * line where those of them stand that begin just now — in whichever voice,
     * while the others are held. `null` when nothing plays.
     */
    showPlayhead(sounding: readonly number[] | null, starting?: readonly number[]): number | null;
    /** The line of music the music is on, from the top; `null` for none. */
    get playedSystem(): number | null;
    /** How far the paper is scrolled, from its top. */
    get scrolled(): number;
    /** Whether the line that goes with the music is in sight. */
    isPlayheadSeen(): boolean;
    /**
     * Bring the line of music into view that sounds: all of its staves or, where
     * there is no room for them, the upper one with its notes.
     */
    revealPlayhead(): void;
    /**
     * Where in the tune an event is written, for a player to start from: also
     * one that is not drawn, but takes its time.
     */
    findOffset(index: number): number | null;
    /** Whether an event is drawn at all: a rest that only takes time is not. */
    isShown(index: number): boolean;
    /**
     * Where an event — or one of the grace notes in front of it — and its staff
     * are on the page; `null` for one not drawn.
     */
    readBox(index: number, grace?: number | null): ScorePaperBox | null;
    /**
     * Bring an event into view, or what is written on the score, or — with none
     * of them — the place after the last note of `voice`: with all of its line of
     * music, where there is room for that, or with its staff. What was pressed is
     * seen already, and the staves are not to move under the pointer: with
     * `isPressed` only what is out of sight is shown. The browser is not asked for
     * it, as Firefox scrolls to no part of a drawing.
     */
    reveal(index: number | null, options?: ScoreRevealOptions): void;
    /**
     * Whether anything of what {@link reveal} brings into view is seen — or was,
     * while what it is seen through was as high as `height`.
     */
    isInSight(index: number | null, { height, ...options }?: ScoreRevealOptions & {
        height?: number;
    }): boolean;
}
