/**
 * `open-lyric` — the public entry point.
 *
 * Deliberately a re-export of the in-repo barrel rather than a copy: the
 * component layer described in `research/editor-structure-implemented.md`
 * (§"Exposed components") IS the package surface, so the app pages and the
 * published package can never drift.
 */
export * from '../../../src/editor/components/index.js';
export { version } from './version.js';
export { EditorOpenLyricPlugin } from '../../../src/plugins/OpenLyric/open-lyric_component_plugin.js';
export { olEditorOpenLyricPluginData } from '../../../src/plugins/OpenLyric/index.js';
export { BETWEEN_THE_VERSES_EXAMPLE, BILINGUAL_MERCY_RESPONSE_EXAMPLE, COMMENTED_DRAFT_TEMPLATE_EXAMPLE, EXTENDED_WORSHIP_BUILD_EXAMPLE, FIRE_ON_THE_ALTAR_EXAMPLE, HIGHER_THAN_THE_MORNING_EXAMPLE, LEAD_LINE_OFFERING_EXAMPLE, MARCH_OF_GRACE_EXAMPLE, MARKDOWN_DECORATION_DEMO_EXAMPLE, QUIET_RIVER_AT_DAWN_EXAMPLE, REFRAIN_AND_TAG_LIFT_EXAMPLE, SILENT_NIGHT_EXAMPLE, TWELVE_EIGHT_LANTERNS_EXAMPLE, } from '../../../src/plugins/OpenLyric/examples/index.js';
export { registerPlugin, unregisterPlugin, } from '../../../src/editor/scripts/editor-plugin-registry.js';
export { EditorPreferencesStore } from '../../../src/editor/scripts/app/EditorPreferencesStore.js';
export { initializePageTheme, preparePageEnvironment, } from '../../../src/editor/scripts/page-environment.js';
export { EditorPluginTranscript } from '../../../src/plugins/transcript/transcript_component_plugin.js';
export type { EditorPluginTranscriptOptions } from '../../../src/plugins/transcript/transcript_component_plugin.js';
export { OpenLyricPluginScore } from '../../../src/plugins/OpenLyricScore/OpenLyricPluginScore.js';
export { OpenLyricPlayer } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPlayer.js';
export type { OpenLyricPatternRequest, OpenLyricPlayerEventMap, OpenLyricPlayerOptions, OpenLyricPlayerState, OpenLyricPlayerStateEvent, OpenLyricPlayerStepEvent, } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPlayer.js';
export { OpenLyricPluginPlayer } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPluginPlayer.js';
export type { OpenLyricPluginPlayerOptions } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPluginPlayer.js';
export type { OpenLyricElementEvent, OpenLyricScoreStateEvent, OpenLyricWatchElementsOptions, } from '../../../src/plugins/OpenLyricPlayer/ScoreElementWatcher.js';
export { OpenLyricPlayerPlayground } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPlayerPlayground.js';
export type { OpenLyricPlayerPlaygroundOptions, OpenLyricPlayerTheme, } from '../../../src/plugins/OpenLyricPlayer/OpenLyricPlayerPlayground.js';
export type { StrumInstrument, StrumInstrumentId, StrumSoundfont, StrumVoicing, } from '../../../src/plugins/OpenLyricPlayer/instruments.js';
export type { StrumPattern, StrumPatternDefinition, StrumStep, } from '../../../src/plugins/OpenLyricPlayer/patterns.js';
export type { ChordCard } from '../../../src/plugins/OpenLyricPlayer/chord-library.js';
export type { ScoreCue, ScoreMetronomeRequest, ScorePlayer, ScorePlayerEventMap, ScorePlayerSettingsEvent, ScorePlayerState, ScorePlayerStateEvent, ScorePlayerStepEvent, ScorePlayRequest, ScoreRange, ScoreWatchEvent, ScoreWatchRequest, } from '../../../src/plugins/OpenLyricPlayer/ScorePlayer.js';
export type { ScoreSection, ScoreStep, ScoreWord, } from '../../../src/plugins/OpenLyricPlayer/score-timeline.js';
