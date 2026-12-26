/**
 * The colour of a voice, `%%voicecolor blue`, is one that reads well on paper.
 * On a dark page blue notes would hardly be seen. So the colour takes in a part
 * of the ink the score is drawn in, dark on paper and light on a dark page: it
 * is drawn a little darker there, and a good deal lighter here.
 */
/** Where a parsed tune has the colours of its voices: among their notes. */
export type ParsedVoiceColors = {
    lines: {
        staff?: {
            voices?: {
                el_type?: string;
                color?: string;
            }[][];
        }[];
    }[];
};
/** Have every voice with a colour of its own drawn so that it can be read. */
export declare function mixVoiceColors({ lines }: ParsedVoiceColors): void;
