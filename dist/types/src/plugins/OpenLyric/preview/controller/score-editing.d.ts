import { type OpenLyricFenceLocation } from '../../domain/fence-locations.js';
/** Which score the popup has: what was written there, and where that was. */
interface OpenedScore {
    /** The title of the song, by which empty scores are told apart. */
    song: string;
    partName: string;
    lines: readonly string[];
    headerLine: number;
    /** Its place among the scores of that name, and how many there were. */
    order: number;
    count: number;
}
/**
 * Find the score again that the popup was opened on. The song may have changed
 * behind it, and may have several scores of one name: then it is the one with
 * the notes it had, the nearest to where it was — or, if they were changed as
 * well, the one in its place among them. `null` where that cannot be told.
 */
declare function findOpenedScore(markdown: string, { partName, lines, headerLine, order, count }: Omit<OpenedScore, 'song'>): OpenLyricFenceLocation | null;
declare function applyPreviewControllerScoreEditingMethods(PreviewControllerClass: {
    prototype: object;
}): void;
export { applyPreviewControllerScoreEditingMethods, findOpenedScore };
