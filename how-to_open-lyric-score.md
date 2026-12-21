# Open Lyric sheet music — how to use it

Draws the sheet music of an Open Lyric song. The notation in its `ol:Score`
sections becomes staves, in both previews and in what is exported from them.

`OpenLyricPluginScore`, which draws it, is part of the `open-lyric` package. For
the preview components see [`how-to_open-lryic.md`](./how-to_open-lryic.md), and
for how to write a score [`schema.md`](./schema.md).

The staves are engraved by [abcjs](https://www.abcjs.net/) (MIT), a regular
dependency. It is loaded with a lazy `import()` the first time a preview shows a
song with a score, so a page whose songs have none never downloads it.

---

## Attach it

```js
import { OpenLyric, OpenLyricPluginScore } from 'open-lyric';

const preview = new OpenLyric({ container, value: song });
preview.addPlugin('score', new OpenLyricPluginScore());
await preview.mount();
```

The same class attaches to an `OpenLyricMarkdownManager`:

```js
import { OpenLyricMarkdownManager, OpenLyricPluginScore } from 'open-lyric';

const markdown = new OpenLyricMarkdownManager({ container, value: song });
markdown.addPlugin('score', new OpenLyricPluginScore());
await markdown.mount();
```

- Attach one instance to each component.
- In an `OpenLyricDashboard`, attach one to `dashboard.openLyric` and one to
  `dashboard.openLyricMarkdownManager`.
- It may be added or removed after `mount()`. Added, it draws what is on the
  page. Removed (`preview.removePlugin('score')`), it leaves the notation as
  text, which is also what a preview without the plugin shows.
- It takes no options, and an `Editor` has no use for it.

---

## What it draws

- **One picture for each line of music**, as an inline `<svg>`. A line that
  would come out too small for the space there is gets broken into more lines.
- **The key, time and tempo of the song** where the score names none, and the
  key the preview is transposed to. Chord symbols follow **Simply** and
  **Hide Keys**.
- **The page's own look.** Staves and words take the text colour, the font and
  the font size of the preview, so they follow its theme and its settings
  popup. Chord symbols take the colour of the chords over the lyrics.
- **The preview's width**, up to 60 times its font size. A drawing follows its
  panel by scaling at first, and is set anew once the width settles.

A score is drawn once the font it is set in has loaded. If that font cannot be
loaded, the score is drawn in the next one of the `font-family`.

A score is drawn anew when its notation changes. While typing in a long one, the
old staves stay in place until you pause. A score in a closed section is drawn
in the background, so it is there when the section opens.

Double-clicking a note leads to the place in the source where it is written,
like the words of a lyric line.

To hear a score, attach `OpenLyricPluginPlayer` beside this plugin, in either
order. It puts a player over every score and follows the music on the staves
drawn here. [`how-to_open-lyric-player.md`](./how-to_open-lyric-player.md)
describes it.

If the engraver cannot be loaded, or fails on a tune, the notation stays as text
under the line _The sheet music could not be drawn. Its notation is shown
instead._, and the error goes to the console. The next render tries to load it
again.

### Exports

The plugin draws the staves anew for the size of each export, and the export
waits for it:

| Export                                                 | Staves                                                            |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| **Download as Image**, `getValue()`, `getElementMap()` | Drawn for the width of the picture. `'html'` carries them inline. |
| **Download as Presentation**, as PPTX or HTML          | The last slides, small enough to fit each one.                    |
| **Print**                                              | Drawn for the width of the page.                                  |
| **Download as Docx** of the Markdown preview           | One picture for each line of music.                               |

The plain-text form has the notation.

---

## Styling

| Selector or variable     | What it is                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------- |
| `.ol-score`              | One score. Its `color`, `font-family` and `font-size` are what the staves are set in. |
| `.ol-score__staves`      | The drawn staves (`role="img"`, labelled _Sheet music_).                              |
| `.ol-score__system`      | One line of music, an `<svg>`.                                                        |
| `.ol-score__chord`       | A chord symbol over the staff.                                                        |
| `--ol-score-chord-color` | The colour of the chord symbols.                                                      |
| `.ol-score__source`      | The notation as text, while there are no staves.                                      |
| `.ol-score__problem`     | The line that says a score could not be drawn.                                        |
| `data-ol-score-offset`   | On every note, rest and bar line: where it is written, as an index into the score's tune (`data-ol-score-tune` on the `.ol-score`). |

A change of font, font size or width is noticed and drawn. Changing the colour
needs no new drawing.

---

## Limits

- It draws; it does not play. `OpenLyricPluginPlayer` does.
- It reads ABC notation only. A MusicXML, MIDI or MuseScore file has to be
  converted to ABC first.
