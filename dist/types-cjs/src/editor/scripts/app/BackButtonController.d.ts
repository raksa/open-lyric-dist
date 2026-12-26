/** Something that can be open on the page, and that Back closes. */
interface BackLayer {
    isOpen(): boolean;
    close(): void;
}
/**
 * The back button of an Android phone, or the swipe that stands for it.
 *
 * People close things with it: a menu, the chords, the field they typed in. The
 * browser only knows pages, so it left the page, or asked whether to. While
 * something is open a `CloseWatcher` takes the press instead. It lasts for one;
 * then there is a new one for what was open underneath. With nothing open there
 * is none, and Back leaves the page as it does anywhere.
 *
 * - A dialog (`showModal()`) has a watcher of the browser's own.
 * - On a computer a watcher hears Escape, which every layer has its own way
 *   with. So only a touch screen gets one, and Escape takes it away first.
 */
declare class BackButtonController {
    private readonly layers;
    private watcher;
    /** `layers`: what lies on top comes first. */
    constructor({ layers }: {
        layers: readonly BackLayer[];
    });
    bindEvents(): void;
    private sync;
    private unwatch;
}
export { BackButtonController };
export type { BackLayer };
