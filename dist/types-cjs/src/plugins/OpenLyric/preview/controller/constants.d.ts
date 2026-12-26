declare const ATTACHMENT_VALUE_RE: RegExp;
declare const DEFAULT_TEMPO_BPM = 70;
declare const MIN_TEMPO_BPM = 40;
declare const MAX_TEMPO_BPM = 240;
declare const DECLARE_PART_POPUP_MARGIN_PX = 12;
declare const DECLARE_PART_POPUP_OFFSET_PX = 8;
declare const STRUCTURE_DEFINITIONS_BY_HEADER: Map<string, {
    code: string;
    header: string;
    allowsNumbering: boolean;
}>;
declare const OPEN_LYRIC_EXPORT_CONTROL_SELECTOR = ".ol-song-view__structure-key-control, .ol-song-view__simplify-toggle";
declare const OPEN_LYRIC_EXPORT_PROGRESS_TOTAL_STEPS = 6;
declare const OPEN_LYRIC_PRINT_WINDOW_FEATURES = "popup=yes,width=1280,height=900";
declare const OPEN_LYRIC_PRINT_THEME_NAME = "light";
declare const OPEN_LYRIC_PRINT_LIGHT_INK_COLOR = "#1f2a37";
declare const OPEN_LYRIC_PRINT_LIGHT_SURFACE_COLOR = "#ffffff";
declare const OPEN_LYRIC_POWERPOINT_MAX_LINES_PER_SLIDE = 8;
declare const OPEN_LYRIC_POWERPOINT_SLIDE_IMAGE_OPTIONS: Readonly<{
    type: "png-image";
    isWithInfo: false;
    width: 1920;
    height: 1080;
    backgroundAlpha: 1;
    fontSize: 48;
}>;
declare const OPEN_LYRIC_POWERPOINT_DEFAULT_FONT_DETECTION_SAMPLE_TEXT = "WWWWmmmm1234567890OpenLyric";
declare const OPEN_LYRIC_POWERPOINT_GENERIC_FONT_FAMILIES: string[];
declare const OPEN_LYRIC_POWERPOINT_DEFAULT_TYPOGRAPHY: Readonly<{
    chromeFontFace: "Arial";
    lyricFontFace: "Courier New";
    lyricFontSize: 24;
}>;
declare const loadHtmlToImageModule: () => Promise<{
    default: typeof import("html-to-image");
    toSvg<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<string>;
    toCanvas<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<HTMLCanvasElement>;
    toPixelData<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<Uint8ClampedArray>;
    toPng<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<string>;
    toJpeg<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<string>;
    toBlob<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<Blob | null>;
    getFontEmbedCSS<T extends HTMLElement>(node: T, options?: import("html-to-image/lib/types").Options): Promise<string>;
}>;
declare function isTransparentColor(colorValue: any): boolean;
declare function normalizeFontFamilyName(fontFamily: any): string;
declare function resolveCssUrls(cssText: any, baseUrl: any): string;
declare function escapeStyleElementText(cssText: any): string;
export { ATTACHMENT_VALUE_RE, DECLARE_PART_POPUP_MARGIN_PX, DECLARE_PART_POPUP_OFFSET_PX, DEFAULT_TEMPO_BPM, MAX_TEMPO_BPM, MIN_TEMPO_BPM, OPEN_LYRIC_EXPORT_CONTROL_SELECTOR, OPEN_LYRIC_EXPORT_PROGRESS_TOTAL_STEPS, OPEN_LYRIC_POWERPOINT_DEFAULT_FONT_DETECTION_SAMPLE_TEXT, OPEN_LYRIC_POWERPOINT_DEFAULT_TYPOGRAPHY, OPEN_LYRIC_POWERPOINT_GENERIC_FONT_FAMILIES, OPEN_LYRIC_POWERPOINT_MAX_LINES_PER_SLIDE, OPEN_LYRIC_POWERPOINT_SLIDE_IMAGE_OPTIONS, OPEN_LYRIC_PRINT_LIGHT_INK_COLOR, OPEN_LYRIC_PRINT_LIGHT_SURFACE_COLOR, OPEN_LYRIC_PRINT_THEME_NAME, OPEN_LYRIC_PRINT_WINDOW_FEATURES, STRUCTURE_DEFINITIONS_BY_HEADER, escapeStyleElementText, isTransparentColor, loadHtmlToImageModule, normalizeFontFamilyName, resolveCssUrls, };
