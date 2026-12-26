/** What the details are whose name says little to who only sings. */
declare const DETAIL_MEANINGS: Readonly<Record<string, string>>;
/** The parts of a song that musicians have a word for, and singers do not. */
declare const SECTION_MEANINGS: Readonly<Record<string, string>>;
/** Plain words for a list or a box over the page. */
declare function createPlainWords(text: string): HTMLElement;
/** The name of a detail, as a list offers it, and what that is. */
declare function describeDetail(fieldName: string): (string | Node)[];
/** "Tag (the last line once more)": what a list of the browser can show. */
declare function describeSectionType(header: string, translate: (label: string) => string): string;
/** There is one at least: a recording, or one more link. */
declare function listExpectedDetails(button: Element): string[];
/** "Tempo, who wrote it …": a few of many, in the language of the page. */
declare function joinExamples(names: string[], translate: (label: string) => string): string;
declare function applyPreviewControllerPlainWordsMethods(PreviewControllerClass: any): void;
export { DETAIL_MEANINGS, SECTION_MEANINGS, applyPreviewControllerPlainWordsMethods, createPlainWords, describeDetail, describeSectionType, joinExamples, listExpectedDetails, };
