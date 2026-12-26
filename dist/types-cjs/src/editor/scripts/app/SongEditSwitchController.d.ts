interface PanelVisibility {
    editorVisible: boolean;
    previewVisible: boolean;
    openLyricVisible: boolean;
}
interface SongEditSwitchLayout {
    isOpenLyricPanelAvailable(): boolean;
    isStackedShellLayout(): boolean;
    setSongEditing(isEditing: boolean): void;
}
/**
 * The topbar's "Edit song" and "Done": from the song view to the page the song
 * is edited on — the markdown preview — and back.
 *
 * A page opens on the song view, which is for reading, and nothing in it says
 * where a word is changed. The panel toggles lead there too, for those who
 * know what the panels are; this button is for those who only know their song.
 * It is not there while the text panel is open, nor where there is nothing to
 * switch between or nothing to write to. With it, beside the song that is read,
 * goes "New Song": in the menu of the topbar it is behind three dots.
 *
 * Both ways keep the reader's place in the song, and "Done" shows what was
 * changed there. The page to edit on opens with the song's details folded, or
 * the words would be far below them.
 *
 * Who wrote the song is folded there. If that was changed the fold is open, so
 * that whoever has just typed a name finds it. And "Done" is where one asks
 * whether it is saved: once a visit, the page says that the changes are kept.
 *
 * A tap on a chord of the song, or on its key, shows how it is played. For who
 * wanted to change it, a button there leads to it on that page. So does one
 * beside the links of the song, and another to the form for one more.
 */
declare class SongEditSwitchController {
    private readonly layoutController;
    private readonly foldDetails;
    private readonly changeChord;
    private readonly changeKey;
    private readonly changeLinks;
    private readonly addLink;
    private factsBefore;
    /** The song as it was at "Edit song"; `null` where that was not pressed. */
    private textBefore;
    private hasToldKept;
    constructor({ layoutController, foldDetails, changeChord, changeKey, changeLinks, addLink, }: {
        layoutController: SongEditSwitchLayout;
        foldDetails?: () => void;
        /** Open what changes a chord: the one at `index` in that line. */
        changeChord?: (line: number, index: number) => void;
        changeKey?: () => void;
        changeLinks?: () => void;
        addLink?: () => void;
    });
    bindEvents(): void;
    /** To the page the song is edited on, unless a page to edit on is open. */
    open(): void;
    /** Back to the song. Words that cannot be written keep their page open. */
    close(): void;
    /** Whether the page to edit on stands where the song was, as on a phone. */
    isInPlaceOfSong(): boolean;
    /** Follow the panels: whether the button is there, and what it says. */
    sync({ editorVisible, previewVisible }: PanelVisibility): void;
    /** A button in the picture of a chord, which has just opened for one. */
    private offerChange;
    /** Two buttons beside the name of the links, which have just been unfolded. */
    private offerLinkChange;
    private isShown;
    private isAvailable;
    /** Answers with the reader's place, for a view that was not there before. */
    private switchView;
}
export { SongEditSwitchController };
