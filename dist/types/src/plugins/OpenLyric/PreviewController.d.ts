import { type KeptSong } from './preview/controller/song-starting.js';
/**
 * Owns preview rendering, preview-to-editor navigation, and chord popup
 * interactions for both preview panes.
 */
declare class PreviewController {
    [key: string]: any;
    constructor({ getCurrentValue, getKeptSongs, isPreviewInPlaceOfSong, preferences, showPreviewPanel, }: {
        getCurrentValue: any;
        getKeptSongs?: (() => KeptSong[]) | null | undefined;
        isPreviewInPlaceOfSong?: (() => boolean) | null | undefined;
        preferences?: null | undefined;
        showPreviewPanel?: (() => void) | null | undefined;
    });
}
export { PreviewController };
