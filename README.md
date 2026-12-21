# Open Lyric

Embeddable, framework-free Open Lyric components: the song **editor**, the
**markdown preview**, the **lyric preview**, and the **dashboard** shell that
composes all three — with **sheet music** drawn as staves in the previews, and a
**player** that makes a preview's scores, strumming patterns and chords audible.

![The Open Lyric dashboard: the song editor, the markdown preview and the lyric preview side by side, with a chord diagram open](screenshots/dashboard.png)

This package is primarily used in
[Open Worship app](https://github.com/OpenWorshipApp/open-worship-app-dt).

The components, their lifecycle, the event API, theming and the plugin system
are described in `how-to_open-lryic.md`, the drawn sheet music in
`how-to_open-lyric-score.md`, the player in `how-to_open-lyric-player.md`, and
the notation in `schema.md` — all four ship in this package. This README covers
only what is specific to the published package.

## Install

```bash
npm i open-lyric
```

`monaco-editor` (**0.57.x** — the peer range is `^0.57.0`, one minor, because
`Editor` imports some of Monaco's internal modules) is an **optional peer
dependency**: `Editor` and `OpenLyricDashboard` need it, the two previews and
the player do not use it. A Vite 8 build needs it installed all the same:
`open-lyric` names some of its modules, and the build fails where it cannot find
them. Its styling needs no wiring either: the ESM modules we import pull in the
`.css` they need module by module, and those imports stay external, so your
bundler picks them up.

## Use

```js
import { OpenLyric } from 'open-lyric';

const preview = new OpenLyric({
  container: document.getElementById('root'),
  value: '```ol:Chorus\nSing [G]out\n```\n',
  theme: 'dark',
});

await preview.mount();
preview.getStructure(); // ordered part names
preview.destroy();
```

Every component follows the same lifecycle — `container` → `value`/`theme` →
`mount()` → `unmount()`/`reload()` → `destroy()` — and the same `on(event, fn)`
subscription surface.

### Draw and play the music

```js
import {
  OpenLyric,
  OpenLyricPluginPlayer,
  OpenLyricPluginScore,
} from 'open-lyric';

const preview = new OpenLyric({ container, value: song });
preview.addPlugin('score', new OpenLyricPluginScore());
preview.addPlugin('player', new OpenLyricPluginPlayer());
await preview.mount();
```

`OpenLyricPluginScore` draws every `ol:Score` as staves, on the page and in what
is exported from it. `OpenLyricPluginPlayer` gives every score and strumming
pattern a ▶, and a click on a chord plays it. Each works without the other, and
both attach to an `OpenLyricMarkdownManager` the same way. Both read scores with
[abcjs](https://www.abcjs.net/) (MIT), a regular dependency that is loaded with
the first score.

The player used to be the package `open-lyric-plugin-player`. It exports the
same classes from here, so change the import and uninstall that package.

## Turn speech into lyrics

```js
import { Editor, EditorPluginTranscript } from 'open-lyric';

EditorPluginTranscript.installShellMarkup();
const editor = new Editor({ container });
editor.addPlugin('transcript', new EditorPluginTranscript());
await editor.mount();
```

`EditorPluginTranscript` records or uploads audio and puts the words at the
caret. Audio goes from the browser straight to ElevenLabs with the user's own
API key, which stays in their browser; there is no server. It used to be the
package `open-lyric-plugin-transcript`: change the import and uninstall that
package.

## Module formats

Ships **ESM and CommonJS**, with per-condition TypeScript declarations:

| Condition | Code             | Types              |
| --------- | ---------------- | ------------------ |
| `import`  | `dist/index.js`  | `dist/index.d.ts`  |
| `require` | `dist/index.cjs` | `dist/index.d.cts` |

Verified against `moduleResolution: bundler` and `node16` (both `.mts` and
`.cts` consumers), and by executing both flavors in a real DOM.

## Exports

| Subpath               | Contents                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `open-lyric`          | The four components, base classes, types, `EditorOpenLyricPlugin`, sheet music (`OpenLyricPluginScore`), the player (`OpenLyricPlayer`, `OpenLyricPlayerPlayground`, `OpenLyricPluginPlayer`), transcription (`EditorPluginTranscript`), and `version`. |
| `open-lyric/internal` | **Not public.** Shared internals the first-party plugin packages import instead of duplicating.     Do not depend on it. |

`version` is this package's own version, taken from its `package.json` at build
time — so it always matches the release you installed:

```js
import { version } from 'open-lyric';
```

Plugin packages export a `version` of their own and bump independently of the
core, so don't treat this one as the build number for a plugin.

## Requirements and caveats

- **Browser only.** The module graph touches `document` at evaluation time, so
  it cannot be imported in bare Node. Use it in a browser, or a DOM-emulating
  test environment (jsdom, happy-dom).
- **A bundler is required.** Both flavors keep bare specifiers
  (`monaco-editor/…`, `marked`, …) external, and some of those dependencies are
  ESM-only. Your bundler resolves them; plain `node -e "require('open-lyric')"`
  will not.
- **Do not mix `import` and `require` of this package in one app.** The wrap
  phase keeps module-level state (`refs`, the id counter behind
  `linkFragmentIds`), so loading both flavors would give you two independent
  copies of it — the classic dual-package hazard. Pick one condition and let
  the plugin packages follow it.
- **IIFE/UMD output targets lose asset URLs.** Assets are referenced through
  `new URL(..., import.meta.url)`; a bundler targeting IIFE/UMD has no
  `import.meta`, and the dictionaries, fonts, and workers will not resolve.
  Target ESM (or CJS, which carries a `document.currentScript` shim).

## Notes on the artifact

- **ESM + CJS**, `es2022`, with sourcemaps.
- **Assets are emitted as files**, not inlined, and referenced through
  `new URL(..., import.meta.url)` so they resolve correctly from
  `node_modules`. (This is why the build does not use Vite's `build.lib` mode,
  which force-inlines every asset regardless of `assetsInlineLimit`.)
- **~30 MB unpacked**. About 16 MB of it is the Google Sans font family, pulled
  in by `editor/styles/google-sans-font.ts` — the module that builds the
  `@font-face` rules the components declare on the page
  (`internal/font-styles.ts`) and the standalone chrome inlines again inside
  its print and image-export documents. About 5 MB is the player's sound files:
  a page that plays nothing loads none of them, and one that does loads the
  soundfont of the instrument it plays. Language assets (script fonts,
  dictionaries, spellcheck workers, keyboards) are NOT here: they ship with
  the language plugin packages, whose plugin classes contribute them wherever
  they are composed. The JS itself is ~1.3 MB (~310 kB gzipped) and Monaco
  stays external.
- **Wrap phase.** `OpenLyricDashboard` still drives the existing application
  underneath, so importing the barrel pulls in the whole app — which is why
  importing this package currently requires a DOM, and why the plugin
  packages share the core's stateful modules through `open-lyric/internal`
  instead of bundling copies. Their heavy data (dictionaries, workers, fonts,
  controllers) is their own; composing a plugin is what enables its feature.

## Licenses

This package's code is MIT, the player's voice engine included. The sound the
player makes comes from separate, unmodified asset files in `dist/assets/`, each
beside its license:

- the WebAudioFont player script (GPL-3.0-or-later, by Sergey Surikov), which
  only decodes the soundfonts — license in
  `dist/assets/WebAudioFontPlayer.LICENSE.md`;
- the webaudiofontdata soundfonts of the FluidR3_GM bank (MIT) — license in
  `dist/assets/webaudiofontdata.LICENSE`.

The player script is loaded at runtime by its own `<script>` tag, when something
first plays. It is never bundled into the MIT code.
