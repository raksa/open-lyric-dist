/** The views of the song, by their name in `refs`. */
declare const VIEWS: readonly ["preview", "openLyricPreview"];
interface SongPlace {
    /** The first line in sight: a line of the document, and its words. */
    line: number;
    words: string;
    /** Which one in the view that is: a chorus stands there more than once. */
    index: number;
    /** How far below the top of the view it is. */
    offset: number;
}
type SongPlaces = Partial<Record<(typeof VIEWS)[number], SongPlace>>;
interface SongPlaceStore {
    loadSongPlaces(): SongPlaces | null;
    saveSongPlaces(places: SongPlaces): void;
}
/**
 * The reader's place in the song, kept while the page changes under it.
 *
 * A phone that is turned gives every line another length, and the browser only
 * keeps how many pixels a panel was scrolled. A phone that needs its memory
 * drops a page in the background, and loads it anew when its reader comes back
 * from another app: the draft has the words then, and this has the place. In
 * another song there is no such place.
 */
declare class SongPlaceController {
    private readonly store;
    private readonly isEditing;
    private readonly views;
    constructor({ store, isEditing, }: {
        store: SongPlaceStore;
        /** Whether something is open on the page that stays in sight instead. */
        isEditing: () => boolean;
    });
    /** After the previews', whose open fields write their words at this moment. */
    bindEvents(): void;
    private save;
    /** Once the page has its layout. */
    restore(): void;
}
export { SongPlaceController };
