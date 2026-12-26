/**
 * Carries the colours a stylesheet gives the parts of an `<svg>` into an
 * export. An `<svg>` is copied whole, and no rule of the page reaches the copy,
 * so a part coloured by its class would come out in the colour of the drawing.
 */
/**
 * Write the resolved `fill` and `stroke` of every classed part of the SVGs
 * under `source` onto the same part under `target`, a deep copy of `source`.
 */
export declare function inlineSvgPaint(source: Element, target: Element): void;
