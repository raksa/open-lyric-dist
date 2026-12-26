/**
 * Close a dialog with a click beside it, which lands on the dialog element
 * itself. A drag over the words of a field that ends beside the dialog is
 * reported as such a click, too, and is not one: what was chosen in the dialog
 * would be lost.
 */
declare function closeOnBackdropClick(dialog: HTMLElement, close: () => void): void;
export { closeOnBackdropClick };
