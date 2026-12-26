import { type StructureEdit } from '../../domain/structure-edit.js';
declare const STEP_ACTION = "open-structure-step-menu";
/** At the end of the lists of the parts there are. */
declare const NEW_PART_TEXT = "New verse or other part\u2026";
/** `Verse 1` is sung; an `Instrumental` or a `Note` only comes. */
declare function isSungPart(partName: string): boolean;
/**
 * Whether what stands around this part comes once when it goes. A chorus
 * answers the verse that goes; around a solo it is as likely to be the end of
 * the song, sung again.
 */
declare const comesOnceWithout: typeof isSungPart;
declare function applyPreviewControllerStructureMenuMethods(PreviewControllerClass: any): void;
/**
 * What has become of a part that was taken out of the order, of which `steps`
 * are left: what the reader took it out of is the song.
 */
declare function describeRemoval(partName: string, steps: StructureEdit['steps'], hasSection?: boolean): {
    also?: {
        template: string;
    }[] | undefined;
    template: string;
    args: string[];
};
/** "Chorus is now sung 2 times", in the form its part takes. */
declare function describeRepeat(partName: string, repeat: number): {
    template: string;
    args: (string | number)[];
};
export { NEW_PART_TEXT, STEP_ACTION, applyPreviewControllerStructureMenuMethods, comesOnceWithout, describeRemoval, describeRepeat, };
