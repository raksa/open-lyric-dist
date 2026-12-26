declare function parseAliasedSectionName(partText: any, allowZwspSeparators?: boolean): {
    originalPartText: string;
    parsedHeader: any;
} | null;
declare function mergeChordPlacementLineWithLyrics(chordLine: any, lyricLine: any, allowZwspSeparators?: boolean): string | null;
declare function parseOpenLyricPlainText(rawText: any): {
    hasConflictingDuplicates: boolean;
    markdown: string;
    renamedSections: {
        from: any;
        to: any;
    }[];
    matchesPlainTextFormat: boolean;
    placeholdersUsed: string[];
};
export { mergeChordPlacementLineWithLyrics, parseAliasedSectionName, parseOpenLyricPlainText, };
