/**
 * What a phone's keyboard leaves of the popup.
 *
 * The keyboard lies over the page: the popup keeps its height, and only the
 * browser's visual viewport says how much of it can still be seen. So while it
 * is open the popup is made as high as that part, and `data-covered` has the
 * style sheet put away what is not needed to type.
 */
/**
 * Fit the popup into what can be seen, from now until the function returned
 * is called. `onFit` is told each time, for what is typed in to be shown.
 */
export declare function watchScoreViewport(dialog: HTMLElement, onFit: () => void): () => void;
