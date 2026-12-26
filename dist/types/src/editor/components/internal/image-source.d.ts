/**
 * What `html-to-image` draws a node from: a finished copy, in an `<svg>`.
 *
 * Left to itself, the library makes the copy, one element at a time. Where the
 * engine has no `cssText` for a computed style (Safari, Firefox) it sets every
 * property on its own, in Safari with the page's custom properties among them:
 * close to two seconds an element, so a song froze the page for half an hour.
 * In Chrome the same song took nine seconds.
 *
 * An `<svg>` it copies whole, though. So it gets one that holds the copy, with
 * what each element resolved written into it at once (`inline-styles.ts`), and
 * is left with the rest: the files the copy links to, and drawing it.
 */
import type * as HtmlToImage from 'html-to-image';
type ImageOptions = NonNullable<Parameters<typeof HtmlToImage.toPng>[1]> & {
    pixelRatio: number;
};
/**
 * The arguments to call `html-to-image` with to draw `node`, which is laid out
 * in the document: `library.toPng(...(await prepareImage(library, node, {})))`.
 */
declare function prepareImage(library: Pick<typeof HtmlToImage, 'getFontEmbedCSS'>, node: HTMLElement, options: ImageOptions): Promise<[HTMLElement, ImageOptions]>;
export { prepareImage };
