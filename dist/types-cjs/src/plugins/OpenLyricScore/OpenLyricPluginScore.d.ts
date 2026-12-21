import type { OpenLyricComponentHost, OpenLyricPlugin, OpenLyricRenderContext, OpenLyricSurface } from '../../editor/components/index.js';
/**
 * `OpenLyricPluginScore` — sheet music for the two preview components,
 * `OpenLyric` (`lyric`) and `OpenLyricMarkdownManager` (`markdown`): draws the
 * notation of every `ol:Score` as staves, on the page and in what is exported
 * from it. Without the plugin a preview shows the notation as text.
 *
 * Attach one instance per component.
 */
export declare class OpenLyricPluginScore implements OpenLyricPlugin {
    #private;
    readonly id = "score";
    readonly apiVersion: 1;
    readonly surfaces: readonly OpenLyricSurface[];
    /**
     * Attached to a preview that is already mounted, nothing has rendered with
     * this plugin yet.
     */
    onMount(host: OpenLyricComponentHost): void;
    onAfterRender(host: OpenLyricComponentHost, { root }: OpenLyricRenderContext): void;
    onExportRender(_host: OpenLyricComponentHost, { root }: OpenLyricRenderContext): Promise<void>;
    onUnmount(host: OpenLyricComponentHost): void;
}
