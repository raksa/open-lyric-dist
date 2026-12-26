/**
 * The places of the song order, between which a new part is put.
 *
 * Which one is meant is said by the plus that is pressed between two cards
 * (adding-here.ts), or picked from a list that has all of them in words
 * (section-naming.ts).
 */
/** Where a part is put in the song order: beside the step at `index`. */
interface OrderPlace {
    side: 'before' | 'after';
    index: number;
    /** What that step is, as the reader saw it. */
    partName: string;
}
/** All of them: before the first step, and after each. None without a step. */
declare function listOrderPlaces(markdown: string): OrderPlace[];
/** How many steps are sung before what is put there: which of the list it is. */
declare function countStepsBefore({ side, index }: OrderPlace): number;
/** Each place in words: "Between Verse 1 and Chorus". */
declare function describeOrderPlaces(places: readonly OrderPlace[]): {
    template: string;
    args: string[];
}[];
/**
 * The place for what goes on the page below line `afterLine`, between two
 * cards: where the part above is followed by the one below. Where it never is,
 * right before the one below: in `V1CV2CB` a solo between Verse 2 and Bridge
 * comes after the chorus of that verse. `null` where neither is sung.
 */
declare function findOrderPlaceAt(markdown: string, afterLine: number): OrderPlace | null;
export { countStepsBefore, describeOrderPlaces, findOrderPlaceAt, listOrderPlaces, };
export type { OrderPlace };
