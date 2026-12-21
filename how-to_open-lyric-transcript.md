# Open Lyric transcription — how to use it

`EditorPluginTranscript` turns audio into text in the editor: record or upload
it, and the words land at the caret. It is part of `open-lyric`. Audio goes from
the browser straight to ElevenLabs with the user's own API key, which is entered
at runtime and kept in local storage — **no server is involved**.

The components themselves are described in
[`how-to_open-lryic.md`](./how-to_open-lryic.md), the song notation in
[`schema.md`](./schema.md).

---

## Use

```js
import { Editor, EditorPluginTranscript } from 'open-lyric';

// Before composing the plugin: installs the transcript chrome on the page.
EditorPluginTranscript.installShellMarkup();

const editor = new Editor({ container });
editor.addPlugin(
  'transcript',
  new EditorPluginTranscript({
    provider: 'elevenlabs',
    container: document.querySelector('#myTranscriptChrome'), // optional
  }),
);
await editor.mount();
```

Surfaces: `editor` and `dashboard`. `transcript` is a **singleton kind** — a
component rejects a second transcript plugin.

`installShellMarkup()` comes first because the plugin's `install()` checks the
document for transcript markup (the banner, the upload dialog, the trigger
controls) and throws when it finds none. To drop transcript from a page, remove
both lines.

### Options

| Option      | Meaning                                                                            |
| ----------- | ---------------------------------------------------------------------------------- |
| `provider`  | The backend. `'elevenlabs'` today — browser-direct, key held in local storage.      |
| `container` | Where a **standalone** mount installs the browser-warning banner and the dialogs.   |

Omit `container` and each piece falls back on its own: the banner into a
fixed-position toast panel the plugin creates at the bottom of the viewport, so
a host with nowhere to put it still gets one; the dialogs into the dashboard
shell root (`[data-ol-ref="app"]`) when a dashboard is on the page, and nowhere
at all without one — a bare `Editor` has no shell to hang a modal on. Either
way the install is skipped when the document already renders markup of its own,
and `uninstall()` removes only what the plugin itself mounted.

---

## What works where

The DOM this plugin owns outright is the browser-warning banner and the upload +
permission dialogs. The chrome that *triggers* the flow — record toggle, locale
select, upload button, level meter — renders into the **editor shell's** panel
markup, which the controller reaches through the shell refs. So:

- On a host that installs that shell chrome (`OpenLyricDashboard` and the shell
  markup installers), the controller is mounted and the full flow works.
- On a bare standalone `Editor`, the plugin is largely **declarative** today:
  the host validates it and installs its scoped style, and can reach the real
  factory through `createController(context)` if it can supply the context.

Transcription needs desktop Chrome; the banner is what tells a user on anything
else.

The plugin's stylesheet is a separate asset, loaded when the plugin is
installed, so a page that never attaches it never loads it.

---

## Moving from `open-lyric-plugin-transcript`

This plugin used to be the package `open-lyric-plugin-transcript`. The class
and its options are the same; change the import and uninstall that package:

```js
// before
import { EditorPluginTranscript } from 'open-lyric-plugin-transcript';
// now
import { EditorPluginTranscript } from 'open-lyric';
```

That package exported a `version` of its own. There is only one now: `version`
from `open-lyric`.

---

## Caveats

- **The API key is the user's, and it lives in their browser.** Nothing is
  proxied; audio goes from the page straight to ElevenLabs.
- **Browser only**, like the rest of `open-lyric`.
