/**
 * Carries the colours a stylesheet gives the parts of an `<svg>` into an
 * export. The library that draws an image of the page (`html-to-image`) copies
 * an `<svg>` whole, and no rule of the page reaches what is inside it, so a
 * part coloured by its class would come out in the colour of the drawing.
 */
/**
 * Write the resolved `fill` and `stroke` of every classed part of the SVGs
 * under `source` onto the same part under `target` — a deep copy of `source`,
 * or `source` itself.
 */
export declare function inlineSvgPaint(source: Element, target?: Element): void;
