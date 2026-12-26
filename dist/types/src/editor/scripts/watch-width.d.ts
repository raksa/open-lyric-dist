/**
 * Call `onChange` when `view` gets another width, as when a phone is turned:
 * its lines get another length then, and stand somewhere else. A view that was
 * hidden meanwhile has no lines that anybody saw: it is not told about.
 *
 * Answers whether that has happened and `onChange` is still to come: events of
 * the same moment are not the reader's doing.
 */
declare function watchWidth(view: HTMLElement, onChange: () => void): () => boolean;
export { watchWidth };
