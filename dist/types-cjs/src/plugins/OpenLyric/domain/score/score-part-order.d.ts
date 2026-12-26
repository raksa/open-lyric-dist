/**
 * The order the parts of a score are played in, as `P:` says it in front of the
 * music: `AABA`, or `((AB)3.C)2` with numbers and brackets. Each letter is the
 * label of a part.
 */
/** The labels of the parts one by one, or none where a text is no such order. */
export declare function readScorePartOrder(order: string): string[];
