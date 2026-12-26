/** The score that is edited, as it stands in the song. */
interface ScoreDraftOrigin {
    /** The title of the song. */
    song: string;
    /** `Score 1`. */
    partName: string;
    /** The lines of the fence's body. */
    lines: readonly string[];
}
/** Whether anything is kept at all, of whatever score. */
export declare function hasScoreDrafts(): boolean;
/** The lines kept of a score that is opened again; `null` where none are. */
export declare function readScoreDraft(origin: ScoreDraftOrigin): string[] | null;
/** Keep the lines of a score that is being changed; `null` for nothing more. */
export declare function writeScoreDraft(origin: ScoreDraftOrigin, lines: readonly string[] | null): void;
export type { ScoreDraftOrigin };
