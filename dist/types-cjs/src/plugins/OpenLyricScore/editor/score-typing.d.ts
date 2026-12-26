/** What came into a text, and what stands before and after it there. */
export interface ScoreTyping {
    head: string;
    typed: string;
    tail: string;
}
/** What is new in a text: what is left without what both begin and end with. */
export declare function readScoreTyping(before: string, value: string): ScoreTyping;
