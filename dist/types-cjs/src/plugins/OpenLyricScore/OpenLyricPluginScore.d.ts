import type { OpenLyricComponentHost, OpenLyricPlugin, OpenLyricRenderContext, OpenLyricSurface } from '../../editor/components/index.js';
/**
 * `OpenLyricPluginScore` — sheet music for the two preview components,
 * `OpenLyric` (`lyric`) and `OpenLyricMarkdownManager` (`markdown`): draws the
 * notation of every `ol:Score` as staves, on the page and in what is exported
 * from it. Without the plugin a preview shows the notation as text.
 *
 * On a `markdown` preview it also offers the score editor: the popup the
 * button of a `Score` card opens, in which the notation is changed as sheet
 * music (`editor/`).
 *
 * Attach one instance per component.
 */
export declare class OpenLyricPluginScore implements OpenLyricPlugin {
    #private;
    readonly id = "score";
    readonly apiVersion: 1;
    readonly surfaces: readonly OpenLyricSurface[];
    /**
     * The cards with the button are the markdown preview's, so that is where
     * the editor is offered; the lyric view has nothing to open it from.
     */
    install(host: OpenLyricComponentHost): void;
    uninstall(host: OpenLyricComponentHost): void;
    /**
     * Attached to a preview that is already mounted, nothing has rendered with
     * this plugin yet.
     */
    onMount(host: OpenLyricComponentHost): void;
    onAfterRender(host: OpenLyricComponentHost, { root }: OpenLyricRenderContext): void;
    onAfterPatch(host: OpenLyricComponentHost): void;
    onExportRender(_host: OpenLyricComponentHost, { root }: OpenLyricRenderContext): Promise<void>;
    onUnmount(host: OpenLyricComponentHost): void;
}
