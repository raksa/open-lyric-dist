import type { OpenLyricSearchContributionSpec } from '../../../editor/components/internal/types.js';
import type { ScoreDefaults } from '../domain/score/score-check.js';
/**
 * The way from a `Score` card to the score editor.
 *
 * The notation core renders the button and reads and writes the document; the
 * editor draws staves, so it belongs to the score plugin, which hands it over
 * here. A page without that plugin has no editor to open, and shows no button
 * (`preview/controller/score-editing.ts`).
 *
 * The editor is heard through the page's player in the same way: whoever
 * plays hands over a {@link ScoreEditorSound}, and an editor on a page with
 * no player is silent and shows no transport.
 */
/**
 * What became of the lines the editor wanted written: `applied`; `changed`
 * when the score was edited in the text while the editor was open (ask, then
 * `force`); `gone` when the fence is no longer in the document.
 */
export type ScoreEditorApplyResult = 'applied' | 'changed' | 'gone';
export interface ScoreEditorRequest {
    /** Where the popup goes: an element no re-render of the preview replaces. */
    host: HTMLElement;
    /** The title of the card: `Score 1`. */
    label: string;
    /** The lines of the fence's body, as the document has them. */
    lines: string[];
    /** Key, time and tempo of the song, for a score that names none of its own. */
    defaults: ScoreDefaults;
    /**
     * The language the editor's own text is shown in, as a BCP-47 tag: by
     * {@link labels}, or because the page puts it into that language.
     */
    language?: string;
    /** What the languages of the page have for searching the palettes in them. */
    searchLanguage?: OpenLyricSearchContributionSpec;
    /**
     * What the editor's own text reads as in the language of the song's labels,
     * by its English — on a page that does not itself translate what is put on
     * it. Left out, the text stays as it is, for the page to translate or not.
     */
    labels?: Readonly<Record<string, string>>;
    /**
     * What matches one syllable after another in the languages of the page: with
     * it, words that are written without blanks between them can be parted. It is
     * what the plugins of those languages bring (`language.syllablePattern`).
     */
    syllablePatterns?: readonly RegExp[];
    /** Write the edited lines back, as one step of the document's history. */
    apply(lines: string[], options?: {
        force?: boolean;
    }): ScoreEditorApplyResult;
    /**
     * The score as it was changed the last time, where that was neither applied
     * nor discarded: the page had gone, and the editor with it.
     */
    kept?: readonly string[];
    /**
     * Keep the lines as they are changed now, in case the page goes; `null`
     * once there is nothing to keep any more.
     */
    keep?(lines: readonly string[] | null): void;
    /**
     * Told as the editor comes to hold changes it has not written, and as it
     * holds none again. {@link openScoreEditor} listens here as well: that is
     * what {@link hasUnappliedScoreEdits} answers from.
     */
    setUnapplied?(isUnapplied: boolean): void;
}
/** Opens the editor; settles once it is closed, with whether it wrote. */
export type ScoreEditorOpener = (request: ScoreEditorRequest) => Promise<boolean>;
/** Offer an editor to the `Score` cards; the function returned takes it back. */
export declare function registerScoreEditor(opener: ScoreEditorOpener): () => void;
export declare function hasScoreEditor(): boolean;
/**
 * Whether an editor is open on changes it has not written to the document.
 * They are not in the song, whoever saves or shares it: a page that guards
 * its unsaved text guards these too.
 */
export declare function hasUnappliedScoreEdits(): boolean;
/**
 * Open the editor offered last; `false` at once where there is none. What the
 * page plays stops: it would go on under the editor, out of anyone's reach.
 */
export declare function openScoreEditor(request: ScoreEditorRequest): Promise<boolean>;
/** Hear when an editor is offered or taken back. */
export declare function onScoreEditorChange(listener: () => void): () => void;
/** Nothing sounding, sounds loading, playing, or waiting at a place. */
export type ScoreEditorSoundState = 'idle' | 'loading' | 'playing' | 'paused';
/** When something begins to sound, and when it ends. */
export interface ScoreEditorSpan {
    from: number;
    to: number;
}
/**
 * What the score editor needs of a player. Times are seconds at the tune's
 * own tempo; a place in a tune is the offset in its text where a note or a
 * rest is written.
 */
export interface ScoreEditorSound {
    readonly state: ScoreEditorSoundState;
    /** The score loading, playing or waiting, as it was named when played. */
    readonly scoreId: string | null;
    readonly duration: number;
    readonly position: number;
    /** `1` is the tune's own tempo. */
    speed: number;
    isLooping: boolean;
    /** What a loop goes over from its next round on; `null` for all there is. */
    loopRange: ScoreEditorSpan | null;
    hasMetronome: boolean;
    /** Whether the chord symbols are strummed. */
    hasChords: boolean;
    /** Sound notes once, together: a note as it is written. */
    playNotes(midi: readonly number[]): void;
    /** Call it straight from the user's gesture, as browsers require. */
    play(request: {
        id: string;
        tune: string;
        from?: number;
    }): void;
    pause(): void;
    resume(): void;
    /** Stop whatever the page plays, a score of the page as well. */
    stop(): void;
    seek(seconds: number): void;
    /** Go on with the tune as it was edited, from the same place in the music. */
    update(tune: string): void;
    /** The first time each place of a tune comes up, also one that is silent. */
    readTimes(tune: string): Promise<ReadonlyMap<number, ScoreEditorSpan>>;
    /** `error` says why nothing sounds, where a score could not be played. */
    onState(listener: (state: ScoreEditorSoundState, scoreId: string | null, error?: unknown) => void): () => void;
    /**
     * Every place that sounds from now on, as the music reaches it, and which of
     * them begin just now.
     */
    onStep(listener: (scoreId: string, sounding: readonly number[], starting: readonly number[]) => void): () => void;
}
/** Offer sound to the score editor; the function returned takes it back. */
export declare function registerScoreEditorSound(sound: ScoreEditorSound): () => void;
/** The sound offered last; `null` on a page that plays nothing. */
export declare function getScoreEditorSound(): ScoreEditorSound | null;
