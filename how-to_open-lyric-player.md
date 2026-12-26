# The Open Lyric player — how to use it

Hear an Open Lyric song's sheet music, its strumming patterns, and every chord
Open Lyric offers, on ten instruments: acoustic, classical and electric guitar,
piano, electric piano, organ, ukulele, baritone ukulele, bass and upright bass.

The player is part of the `open-lyric` package. For the components it plays in
see [`how-to_open-lryic.md`](./how-to_open-lryic.md), and for the song notation
(`Score`, `Key`, `Time`, `Tempo`, `Strumming Patterns`)
[`schema.md`](./schema.md).

---

## Three exports

```js
import {
  OpenLyricPlayer,
  OpenLyricPlayerPlayground,
  OpenLyricPluginPlayer,
} from 'open-lyric';
```

- **`OpenLyricPlayer`** is the headless player. It has no DOM.
- **`OpenLyricPlayerPlayground`** is the full UI built on it: song key, time
  and tempo, instrument switches, editable pattern cards, and a card for every
  chord.
- **`OpenLyricPluginPlayer`** plugs the player into the preview components,
  `OpenLyric` and `OpenLyricMarkdownManager`. A preview plays nothing until
  one is attached to it.

### Coming from `open-lyric-plugin-player`

These three used to be a package of their own. Import them from `open-lyric`
and uninstall `open-lyric-plugin-player`; their names, options and stored
settings are the same. Do not load both on one page: each has a shared player
of its own, so two patterns could sound at once. That package's `version` has
no counterpart here, as the player now has the version of `open-lyric`.

A Vite 8 build now needs `monaco-editor` installed, which the old package did
without: see [Install](./how-to_open-lryic.md#install).

---

## `OpenLyricPluginPlayer`

```js
import { OpenLyric, OpenLyricPluginPlayer } from 'open-lyric';

const preview = new OpenLyric({ container, value: song });
preview.addPlugin('player', new OpenLyricPluginPlayer());
await preview.mount();
```

The same class attaches to an `OpenLyricMarkdownManager`. Attached, it adds:

- **A player over every score.** See [Sheet music](#sheet-music).
- **A play button on every strumming-pattern card.** The `OpenLyric` preview
  draws the song's `Strumming Patterns` as cards under the song header; the
  Markdown preview draws them in the `Config` card. The button sits in the
  card's title row; on `OpenLyric`, where the cards are folded until opened,
  pressing it plays without opening or closing the card. A press loops the
  pattern in the song's `Key`, `Tempo` and `Time`. On `OpenLyric` the key is the
  one the song is shown in, so a transposition changes what the pattern strums.
  Press again to stop. While a pattern plays, its button shows a stop square and
  the step sounding is highlighted on the card.
- **Chords that play.** A click on a chord (`[G]`, and the `Key` value) rolls
  it. The chord popover still opens as before, and gets a play button in its
  header that rolls the chord again. The popover of a `{p:#n}` pattern
  reference gets one that plays or stops that pattern, like its card's.
- **The chord on your instrument.** Next to a chord popover's play button, a
  view (eye) toggle swaps the popover's guitar diagram for the chord as the
  picked instrument plays it: its fret diagram (ukulele, bass, …) or lit piano
  keys, the instrument's name, and the notes. The ‹ › arrows either side of
  the name step through the instruments, wrapping around. This is the same as
  picking the instrument in the settings popup: the pick is stored and
  chords and patterns then play on it. The view stays on for the next chord
  until pressed again, and redraws when the instrument changes. A chord with no
  voicing on that instrument says so.
- **An Instrument picker in the settings popup** (the gear), listing every
  instrument. The popup's Reset returns it to the configured instrument.

With no `Key` a pattern strums C; with no `Tempo` it plays at 70.

A pattern plays until it is stopped, another pattern or a score starts, or its
card goes away. A re-render keeps it going: an edited pattern changes mid-run,
and a changed key, tempo, time or instrument restarts it.

It works the same on the `OpenLyricDashboard`'s adopt-mode previews. There the
Instrument picker joins the panel's own settings popup, above its Reset, and a
card the panel swaps in without a full render gets its button back.

| Option       | Meaning                                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `instrument` | The instrument to start on and the one Reset returns to. Default `'guitar'`. An unknown id throws.                     |
| `player`     | The `OpenLyricPlayer` to play through. Default: one player the whole page shares.                                      |
| `storageKey` | localStorage key for the instrument a reader picks. Default `openLyricPluginPlayer.instrument`. `null` stores nothing. |

A reader's stored pick outranks `instrument`.

| Member                                      | Does                                                                                                                                                                                          |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `instrument`                                | The instrument patterns, chords and scores play on. Setting it stores the pick, updates the picker, and restarts a pattern that is playing. A score that is playing goes on from where it is. |
| `resetInstrument()`                         | Returns to the `instrument` option and forgets the stored pick. The popup's Reset calls it.                                                                                                   |
| `stop()`                                    | Stops a pattern or score this plugin started.                                                                                                                                                 |
| `watchElements(options, listener)`          | Tells which element of the song a score is about to play. See [Following the song](#following-the-song).                                                                                      |
| `watchScoreState(listener)`                 | Tells whether a score of this preview plays, and whether it says which elements it plays. See [Following the song](#following-the-song).                                                      |
| `player`                                    | The `OpenLyricPlayer` it plays through.                                                                                                                                                       |
| `OpenLyricPluginPlayer.installShellStyle()` | Static. Adds the plugin's stylesheet to `document.head` for the page's lifetime. Optional: an attached plugin brings the sheet with it.                                                       |

**One instance per component.** The plugin's id is `'player'`, and it declares
the `lyric` and `markdown` surfaces. By default every instance plays through
one shared `OpenLyricPlayer`, so only one pattern or score sounds at a time on
the page: starting one in a preview stops what another preview plays.

**Sound starts from the click.** Presses on the play buttons and chords are
user gestures, so the browser lets the audio start. The first press loads the
chord tables and the instrument's soundfont, and the button pulses until the
pattern plays.

**What it leaves alone.** The plugin only decorates the preview on the page.
`getValue()` and `getElementMap()` render their own markup, and the image and
print exports leave everything it adds out. Without the plugin
the preview is unchanged: no buttons, no picker, and chords only open their
popover. `removePlugin('player')` stops what it plays and takes the buttons and
the picker back off.

**Styling.** The stylesheet travels inside the bundle and is installed as one
`<style>` — never a `<link>` to an emitted `.css`, which a Vite dev host serves
as a JavaScript module and the browser then refuses for its MIME type, leaving
every control it styles unstyled. Every rule is scoped under
the `data-ol-player` attribute the plugin puts on the preview it decorates, and
reads the preview's theme variables (`--song-view-chord`, `--preview-ol-chip-bg`,
…), so it follows the preview's theme. The play button is `.olpp-play`, with
`data-state` set to `idle`, `loading` or `playing`. A playing card has
`data-olpp-state="playing"`, and its highlighted step cells have
`data-olpp-step`. The popover's button is the same `.olpp-play`, styled under
`.ol-chord-popup`. The view toggle is `.olpp-view-toggle` (`aria-pressed`
while on), and the view it shows is `.olpp-view`, with `data-kind` set to
`diagram`, `piano` or `none`. Its arrows are `.olpp-view__arrow--previous`
and `.olpp-view__arrow--next`. What it puts on a score is listed
[below](#styling-a-score).

### Sheet music

Every `ol:Score` a preview shows gets a ▶ above it. It plays the score's
notation: in the key the song is shown in, with its repeats, endings and jumps,
at the score's own tempo or else the song's (`Config`), on the picked
instrument. The chord symbols are strummed softly under the notes, also where
slashes stand for these, in that instrument's voicing: each where it is written,
and again on every bar it lasts. Those of all voices and staves are struck, of
two at one time that of the upper voice. They are read in the usual spellings,
with and without brackets (`C(add9)`, `C7(b9)`, `C6/9`, `CmMaj7`, `C-7`,
`Csus`). Over a staff that sounds higher or lower than it is written they sound
as its notes do. Symbols the reader hides with **Hide Keys** are not strummed.

The player needs no staves: a score shown as notation plays too. The staves are
drawn by `OpenLyricPluginScore` (see
[`how-to_open-lyric-score.md`](./how-to_open-lyric-score.md)). Attach it beside
the player, in either order, and the player follows the music on them:

```js
import { OpenLyricPluginPlayer, OpenLyricPluginScore } from 'open-lyric';

preview.addPlugin('score', new OpenLyricPluginScore());
preview.addPlugin('player', new OpenLyricPluginPlayer());
```

- **The notes light up** as they sound, in every voice, and a cursor goes along
  with those that begin, in whichever voice, while others are held. When the
  music comes to a line that is out of view, the page scrolls to it, unless the
  reader has scrolled away from the line before.
- **A click on the staves** moves the music to the note nearest to it. A score
  that plays goes on from there. One that does not waits there for its ▶. A click
  does nothing while another score is playing.

The ▶ turns into a pause button. Paused, the score waits at the note it was on,
and the next press plays on from that note. The button has beside it, before the
score is played as well:

| Control         | Does                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------- |
| **Stop**        | Stops, and goes back to the start. Disabled while the score does not play.                        |
| The time        | Where the music is and how long it lasts, at the speed it plays.                                  |
| **Speed**       | Opens a popup with a slider, 25% to 300% of the score's tempo, and a button back to 100%.         |
| **Play chords** | Strums the chord symbols. On at first.                                                            |
| **Metronome**   | Clicks on every beat, the first of a bar higher, with the music or by itself.                     |
| **Loop**        | Starts over at the end.                                                                           |
| **Volume**      | Opens a popup with a slider, 0% to 100%, for all the player sounds, chords and patterns included. |

Each works while the music plays. They belong to the player, not to the score,
so the bars of all scores show the same, and the next score keeps them; a reload
of the page does not.

**The metronome needs no music.** Its button starts it at once, in the tempo and
the time signature of its score, at the speed that is set. A beat is the lower
number of the time signature. While a score plays it goes with the music, and it
goes on in step when that is paused, stopped or over, until its button is
pressed again. It is off as well once its score is gone from the preview, or a
strumming pattern is played.

**Folded away**, a score that plays has a sign beside its name: bars that move
to the music, and stand still while it is paused, or a metronome while only that
clicks.

How long a score lasts is read once its bar shows on the page and the preview has
been left alone for a moment. Until then the time says `-:--`.

A score that is edited while it plays goes on from the same bar and beat, with
the new notes, also where its tempo is another now. If the sounds cannot be
loaded, or a score has nothing to play, the bar says _This score could not be
played._ until the next press, and the error goes to the console.

**Repeats.** An ending is played as often as its numbers say (`|1,3 … :|2 …
:|`). Endings in words take turns as they stand, the last one for every time
that is left. A repeat sign without a start of its own goes back to where the
repeat before it ended, and to the start where there is none. A repeat is played
99 times at most.

**The order of the parts** (`P:ABA` in front of `K:`) is played once each letter
of it is a label in the music. Jumps are not followed then.

**Jumps.** `D.C.` goes back to the start, `D.S.` to the segno, and with _al
Fine_ or _al Coda_ to the end or over to the coda from there. A jump is taken
the last time the music comes by, and after it repeats are not played again. All
voices go the same way, also one that has no repeat signs of its own.

**Tempo.** Words alone (`Q:"Slowly"`) keep the number in force; only where there
is none anywhere does the name of a usual tempo (`Andante`) give one. `a tempo`
goes back to the number before the last change, `Tempo I` to the first. Each
ending begins in the tempo in front of the first one. Without any tempo a score
plays at 120 quarter notes a minute.

**Loudness.** Music without a dynamic is as loud as `mf`. A dynamic or a hairpin
counts for all voices and parts of its staff, and for all staves of its brace,
until a voice or part has one of its own; that one goes by its own signs from
there on. A hairpin leads to the dynamic at its end if that lies its way, else
one step louder or softer. The chord symbols do not follow the dynamics.

**Signs and grace notes.** Played are the dynamics from `pppp` to `ffff`, `sfz`,
staccato, wedge, tenuto, accents, trill, mordents, turn, roll, arpeggio and
tremolo strokes (three of them as 32nds). Ornaments use the notes of the key and
the accidentals of the bar; over a chord the highest note has the ornament, and
on a note too short for it there is none. Grace notes with a stroke are short.
One without a stroke takes half of its note, and several share half of it at
most.

What it does not do:

- All voices play on the one picked instrument. A percussion staff is silent;
  the chord symbols over it are strummed.
- A fermata is not held. Breath marks, phrase marks, bowings, fingers and
  glissandos are for the eye alone.

#### Following the song

A page can go along with the music: show the slide of each verse as it is
played, or a moment before.

```js
const player = new OpenLyricPluginPlayer();
preview.addPlugin('player', player);

const off = player.watchElements({ preSeconds: 1 }, (event) => {
  if (event.type === 'will-in') {
    showSlide(event.index);
  } else if (event.reason === 'end') {
    showBlank();
  }
});
```

The score says where the parts of the song begin, by the names the song has for
them (`Verse 1`, `Chorus`). Upper and lower case and blanks do not matter:

- a label over the staff, `P:Verse 1`, which counts from the bar it stands in;
- a signal that is drawn nowhere, `[r:section Verse 1]`, right in front of the
  first note, also in the middle of a bar. At one place with a label it counts,
  and not the label.

A score with neither tells nothing.

| Option       | Meaning                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `preSeconds` | How long before an element begins it is told, in seconds on the clock, whatever the speed. Default `0`.          |
| `isByLine`   | Tell of each line of a part, found by the words under the notes (`w:`). Default `false`: of the part as a whole. |

| Field of the event           | Is                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                       | `'will-out'` for the element that is left, then `'will-in'` for the next.                                                                  |
| `index`                      | The place of the element in the song's `Structure`, from 0, as in `getInfo().sections`.                                                    |
| `partName`                   | Its name, `'Verse 1'`.                                                                                                                     |
| `repeatIndex`, `repeatCount` | Which play of a repeated step it is, from 0, and of how many: of `Cx2`, 0 or 1 of 2.                                                       |
| `line`                       | With `isByLine`, `{ index, count }`: the line of the part, as `getElementMap({ type: 'text', isWithKeyNote: false })` has it. Else `null`. |
| `seconds`                    | How long until it begins, on the clock; `0` where the music is in it already.                                                              |
| `reason`                     | Of `will-out`: `'next'`, another element comes; `'end'`, the score is over; `'stop'`, it was stopped or another one was started.           |

- **It goes by where the music is.** A click on the staves, another speed or a
  loop is told like any other step. One who begins to watch in the middle is
  told where the music is.
- **The end is told as it comes**, not `preSeconds` before.
- **Paused, nothing is told.** As the score plays on, the element is told again.
- **A part of the music that the song does not have** is passed over: the element
  before it goes on.
- **Steps are taken in order.** A name that comes again is the next step of that
  name, going round to the start. A part that is repeated in the score (`|: :|`)
  is told each time.
- **Lines** need the words under the notes to be those of the part, more or
  less. The first line begins with the part; one that is not found is not told,
  and where the words are others only the first is.

`watchScoreState` tells `{ state, hasElements }`: `state` as below, of the scores
of this preview alone, and in `hasElements` whether the score names any element
of the song. It is `false` while a score loads for the first time. One that
listens while a score plays or waits is told so at once. Both return the
unsubscribe function, and may be called before the preview is mounted.

#### In the score editor

The score editor of `OpenLyricPluginScore` (the popup a `Score` card of the
Markdown preview opens) is heard through this plugin. Attached on the same page,
it gives the popup a transport — play from the selected note, stop, loop over
the selected notes or the whole score, metronome, chord symbols, speed — and the
sound of a note as it is selected, written or moved, on the picked instrument.
Opening the popup stops what the page plays. The music is followed on the
popup's own paper, and the players over the scores of the page do not go along
with it. Without this plugin the editor is silent.

#### Styling a score

| Selector or attribute      | What it is                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `.olpp-score-bar`          | The controls above a score (`role="group"`, labelled _Score player_).                                                                    |
| `.olpp-score-play`         | Its play button, also an `.olpp-play`. `data-state` is `idle`, `loading`, `playing` or `paused`.                                         |
| `.olpp-score-bar__tool`    | Stop, and the three toggles (`aria-pressed` while on).                                                                                   |
| `.olpp-score-bar__time`    | The time. Each half is as wide as `--olpp-time-room` figures.                                                                            |
| `.olpp-score-bar__speed`   | The button that says the speed (`aria-expanded` while its popup is open).                                                                |
| `.olpp-score-bar__volume`  | The speaker, also an `.olpp-score-bar__tool`. `data-olpp-zero` while there is no sound.                                                  |
| `.olpp-score-slider`       | The popup of either, a native `popover`, with `--speed` or `--volume`: `__value`, `__range` and, for the speed, `__reset` in it.         |
| `.olpp-score-sign`         | In the row of a score that folds. `data-olpp-sign` is `loading`, `playing`, `paused` or `metronome`; it shows while the score is folded. |
| `.olpp-score-bar__problem` | The line that says a score could not be played.                                                                                          |
| `.olpp-score-cursor`       | The cursor over the staves.                                                                                                              |
| `data-olpp-score`          | On the `.ol-score` that plays: `loading`, `playing` or `paused`.                                                                         |
| `data-olpp-sounding`       | On every drawn note that sounds. They take the colour of the chords, `--song-view-chord`.                                                |

---

## `OpenLyricPlayerPlayground`

```js
const root = document.getElementById('root');
const playground = new OpenLyricPlayerPlayground({ container: root });
playground.render();
```

| Option       | Meaning                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| `container`  | Required. The playground appends a root of its own (`.olp-playground`) and leaves existing content alone. |
| `theme`      | `'light'` or `'dark'`. Leave it out and the system's colour scheme decides. Any other value throws.       |
| `player`     | An `OpenLyricPlayer` to share with the host. Without one, the playground makes its own.                   |
| `storageKey` | localStorage key for the settings and patterns. Default `openLyricStrumPlayer.v2`. `null` stores nothing. |

| Member            | Does                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `render()`        | Renders into the container and returns the playground. Calling it again renders afresh with the same settings.        |
| `setTheme(theme)` | Switches to `'light'` or `'dark'`. `undefined` hands the choice back to the system. Works before or after `render()`. |
| `theme`           | The current theme, or `undefined` when the system decides.                                                            |
| `element`         | The root element, or `null` before `render()` and after `destroy()`.                                                  |
| `player`          | The `OpenLyricPlayer` behind the UI.                                                                                  |
| `destroy()`       | Removes the UI and stops its pattern. It destroys a player it made itself. A player you passed in keeps running.      |

**Styling.** The stylesheet travels inside the bundle. On the first `render()` the
playground adds it to `document.head` as one `<style data-olp-stylesheet>`, and
removes it when the last playground is destroyed. Every rule sits under
`.olp-playground`. The colours are CSS custom properties on that root
(`--accent`, `--surface`, `--text`, …), so a host can override them there. The
theme is the root's `data-theme` attribute.

The root paints its own background. To make it fill the page, size it, for
example with `#root > .olp-playground { min-height: 100vh; }`.

Several playgrounds can share a page. Each one mints its own element ids.

---

## `OpenLyricPlayer`

```js
const player = new OpenLyricPlayer();

button.addEventListener('click', () => {
  player.playPattern({
    pattern: 'd--u-- | d-u-d-',
    key: 'E',
    time: '4/4',
    tempo: 70,
    instrument: 'guitar',
  });
});
stopButton.addEventListener('click', () => player.stop());
```

**Call every `play*` method, and `preload`, from a user gesture.** Browsers
only start audio from inside the gesture, before its first `await`. The player
unlocks the audio context synchronously, so call it straight from the handler.

| Member                                                     | Does                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OpenLyricPlayer.instruments`                              | The ten instruments: `guitar` (acoustic), `classical-guitar`, `electric-guitar`, `piano`, `electric-piano`, `organ`, `ukulele`, `baritone-ukulele`, `bass`, `upright-bass`. Each has an `id`, a `label` and a `soundfont`. The classical and electric guitars play a guitar's chord shapes, the electric piano and organ a piano's, the upright bass a bass's. |
| `playPattern({ pattern, key, tempo, time?, instrument? })` | Stops whatever is playing and loops the pattern until `stop()`. Defaults: `time` `'4/4'`, `instrument` `'guitar'`.                                                                                                                                                                                                                                             |
| `playChord(chord, instrument?)`                            | Rolls one chord, alongside any pattern that is playing. Resolves `true` once the notes are queued, or `false` when a later press took over.                                                                                                                                                                                                                    |
| `playNotes(midi, instrument?)`                             | Sounds notes once, together, alongside whatever plays. `midi` is an array of MIDI note numbers, with a fraction for a quarter tone (`60.5`); numbers outside 0–127 are left out. Resolves as `playChord` does, and `false` for no notes. Default `instrument`: `'guitar'`.                                                                                     |
| `stop()`                                                   | Stops the pattern or the score. A pattern's stroke under way finishes, then the strings still ringing are damped over about a second, as a player's palm would. A chord roll rings on.                                                                                                                                                                         |
| `score`                                                    | Plays sheet music, on the same audio: see [`OpenLyricPlayer.score`](#openlyricplayerscore). Starting a score stops a pattern, and the other way round.                                                                                                                                                                                                         |
| `updatePattern(pattern)`                                   | Swaps an edited, parsed pattern in while it plays. The next step plays the edit.                                                                                                                                                                                                                                                                               |
| `preload(instrument?)`                                     | Loads and decodes that instrument's soundfont ahead of time.                                                                                                                                                                                                                                                                                                   |
| `loadChords()`                                             | Loads the chord tables (chords-db) once. The `play*` methods call it themselves.                                                                                                                                                                                                                                                                               |
| `chordsLoaded`                                             | Whether the tables have loaded.                                                                                                                                                                                                                                                                                                                                |
| `getVoicing(instrument, key)`                              | The key's tonic chord as that instrument voices it: `{ chord, midi, card }`. `null` before the tables load, or when nothing fits.                                                                                                                                                                                                                              |
| `resolveChord(instrument, chord)`                          | What a chord looks like and plays: `{ kind: 'diagram' }`, `{ kind: 'piano' }`, or `{ kind: 'none', reason }`. `null` before the tables load.                                                                                                                                                                                                                   |
| `parsePattern(source \| definition, time?)`                | Parses a pattern written in notation. Throws on invalid text.                                                                                                                                                                                                                                                                                                  |
| `state`, `patternId`                                       | `'idle'`, `'loading'` or `'playing'`, and the id of the pattern playing. A score has a `state` of its own, on `score`.                                                                                                                                                                                                                                         |
| `on('state' \| 'step', listener)`                          | Subscribes to an event and returns the unsubscribe function.                                                                                                                                                                                                                                                                                                   |
| `destroy()`                                                | Drops every listener, those of `score` included, then stops. Listeners are not told about that stop.                                                                                                                                                                                                                                                           |

**Patterns.** A pattern can be given in three forms:

- a notation string, which gets the id `'pattern'`;
- a `{ id, label, source }` definition;
- an already parsed pattern.

Each character of the notation is one sixteenth note:

| Character | Means                  |
| --------- | ---------------------- |
| `d`       | down                   |
| `u`       | up                     |
| `x`       | alternating            |
| `-`       | rest                   |
| `\|`      | a break between groups |

A pattern strums the song key's tonic chord (`E`, `C#m`). The tempo counts the
time signature's unit.

**Errors.** `playPattern` rejects in two cases: the pattern does not parse, or
there is nothing to strum (an unreadable key, or no voicing on that instrument).
`playChord` rejects for a chord name Open Lyric's chord theory cannot read
(`Hm7`), for a chord with no voicing on the instrument, and for an unknown
instrument. A soundfont or player script that fails to load does not reject
`playPattern`. It arrives as a `state` event instead: `idle` with an `error`.

**Events.**

- `state` sends `{ state, patternId, error? }`.
- `step` sends `{ patternId, stepNumber }`, where `stepNumber` is 1-based and
  is the step now sounding.

### `OpenLyricPlayer.score`

Plays the ABC notation of one tune. This is what the preview plugin plays
through, and a host can drive it alone:

```js
const { score } = new OpenLyricPlayer();

score.on('step', ({ step }) => highlight(step.sounding));
button.addEventListener('click', () => {
  score.play({
    tune: 'X:1\nM:4/4\nL:1/4\nQ:1/4=90\nK:C\n"C"C E G c|]',
    instrument: 'piano',
  });
});
```

A preview has the complete tune of each score it shows on the score's element,
as `data-ol-score-tune`.

| Member                                          | Does                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `play({ tune, id?, instrument?, from? })`       | Stops what plays and starts this tune, `from` a time in seconds. `id` names it in the events, `'score'` by default. `instrument` defaults to the last one it played on, at first `'piano'`.                                                                                                                                 |
| `cue({ tune, id?, instrument?, from? })`        | Loads the tune and waits at `from`, paused, for `resume()`. It makes no sound and needs no user gesture.                                                                                                                                                                                                                    |
| `pause()`, `resume()`                           | Waits at the note it was on, and plays on from there.                                                                                                                                                                                                                                                                       |
| `seek(seconds)`                                 | Moves to another place, playing on or waiting there.                                                                                                                                                                                                                                                                        |
| `update(tune)`                                  | Swaps an edited tune in, going on from the same place in the music: its bar and its beat, whatever the tempo is now.                                                                                                                                                                                                        |
| `stop()`                                        | Stops, and goes back to the start.                                                                                                                                                                                                                                                                                          |
| `state`, `scoreId`                              | `'idle'`, `'loading'`, `'playing'` or `'paused'`, and the `id` of the tune, `null` when idle.                                                                                                                                                                                                                               |
| `position`, `duration`                          | Where the music is, and how long it lasts. `duration` is `0` until the tune has loaded.                                                                                                                                                                                                                                     |
| `speed`                                         | Settable. `1` is the tune's own tempo. Kept within `0.25` and `3`.                                                                                                                                                                                                                                                          |
| `volume`                                        | Settable, from `0` to `1`, as it is at first. It goes for all the player sounds: chords and patterns, too.                                                                                                                                                                                                                  |
| `startMetronome({ tune, id? })`                 | Turns the metronome on by itself, in the tempo and the meter of this tune: it clicks without music, goes with the music while a score plays, and goes on after it until `hasMetronome` is set to `false`. Asked for again, it keeps its beat. Needs a user gesture. Resolves `false`, and is off, for a tune without music. |
| `metronomeId`                                   | The `id` whose beat such a metronome keeps, else `null`.                                                                                                                                                                                                                                                                    |
| `isLooping`, `hasMetronome`, `hasChords`        | Settable. `hasMetronome` set to `true` clicks with the music only. `hasChords`, which strums the chord symbols, is the one that is on at first.                                                                                                                                                                             |
| `loopRange`                                     | Settable, `{ from, to }` in seconds, or `null` as at first (type `ScoreRange`). What `isLooping` goes over again and again instead of the whole tune. One set while the tune plays holds from the next round.                                                                                                               |
| `instrument`                                    | Settable, one of the ten ids. A tune that plays goes on, on the new instrument.                                                                                                                                                                                                                                             |
| `sections`                                      | The parts of the tune that have a name, each time they come up: `name`, `time`, `duration`, and `words`, a list for each `w:` line (type `ScoreSection`). Empty until the tune has loaded.                                                                                                                                  |
| `watch({ preSeconds?, getCues }, listener)`     | Tells of places of your own, `{ key, time }`, before the music comes to them, as `watchElements` does of the song's: `{ type, cue, seconds, reason? }`. Returns the unsubscribe function.                                                                                                                                   |
| `on('state' \| 'step' \| 'settings', listener)` | Subscribes to an event and returns the unsubscribe function.                                                                                                                                                                                                                                                                |

Every time is in seconds at the tune's own tempo, whatever the `speed`, so a
position stays the same place in the music. Notes that are held where `play`,
`seek` or `resume` begins are struck for what is left of them.

`play` and `resume` need a user gesture, like the `play*` methods above. They do
not reject: a tune with nothing to play, or a sound that fails to load, arrives
as a `state` event, `idle` with an `error`.

- `state` sends `{ state, scoreId, error? }`.
- `step` sends `{ scoreId, step }` each time the music comes to another note or
  rest, and when it is moved. `step.offset` is where that note is written, as an
  index into the text of `tune`, `step.sounding` lists the same for every note
  held at that moment, and `step.starting` for those that begin at it, in
  whichever voice. `step.time` and `step.duration` are its times.
- `settings` sends `{ speed, volume, isLooping, hasMetronome, hasChords }` when
  one of them has changed.

The staves drawn by `OpenLyricPluginScore` carry the same index on every
note, as `data-ol-score-offset`.

---

## How it sounds

Each instrument is played the way a player would play it:

- **Acoustic, classical and electric guitar, ukulele and baritone ukulele**
  strum across their strings in string order. A down stroke starts from the
  lowest string, so a ukulele's high G sounds first. An up stroke comes back
  from the highest string and catches only the top strings: about 60% of a
  guitar's, three of a baritone ukulele's four, all four of a ukulele's. A
  light down stroke, on an `e` or `a` sixteenth, skips a guitar's lowest
  string.
- **Piano, electric piano and organ** play the chord as one, and an up stroke
  plays it without its lowest note (the right hand alone). The piano sounds
  as if the sustain pedal were down. The organ holds its notes until they are
  played again and barely changes with a stroke's force, as an organ's keys
  do.
- **Bass and upright bass** pluck one note a stroke: the root on a down
  stroke, the octave on an up stroke. The bass is an electric one, with the
  harmonics an amplifier gives it, so its line carries even on laptop and
  phone speakers. The upright is darker, as the instrument is.

A string rings until it is struck again or dies away. The strings a stroke
does not touch ring on. A soft stroke sounds darker than a hard one. Each
stroke lands a few milliseconds off the grid, and each note varies a little in
force and tuning, so no two strokes sound the same.

A chord card rolls its notes one string at a time, and a bass plucks them in
turn. A new roll damps the one before it.

The sound has a stereo image, with strings and keys spread across it, and a
short room reverb. A peak limiter keeps it from clipping. Every instrument
plays a pattern at about the same loudness.

---

## Sound files

The player loads its sound from separate asset files that ship in the
`dist/assets/` of `open-lyric`, each beside its license:

- the WebAudioFont player script (GPL-3.0-or-later), which only decodes the
  soundfonts — the package's own MIT code plays the notes. License:
  `dist/assets/WebAudioFontPlayer.LICENSE.md`;
- eight General MIDI soundfonts of the FluidR3_GM bank, from webaudiofontdata
  (MIT): steel-string guitar, nylon guitar (the classical guitar and both
  ukuleles), clean electric guitar, grand piano, electric piano, percussive
  organ, electric bass (pick) and acoustic bass (the upright). License:
  `dist/assets/webaudiofontdata.LICENSE`.

A page loads only the soundfont of the instrument it plays. The room reverb is
synthesised in code and loads no file.

Each file is byte-for-byte the published file, and each loads through its own
`<script>`. The package code refers to them with `new URL(…, import.meta.url)`,
so a bundler that handles that pattern (Vite, webpack 5, Rollup, esbuild)
copies them next to the host's bundle.

Every file carries a `sha384-` pin, checked **when the package is packed**
against the asset the build emitted — not at runtime as an `integrity`
attribute. That is deliberate: these URLs are same-origin and bundler-resolved,
so SRI guards nothing the host does not already control, and it cannot survive
the trip. A Vite dev host serves a `.js` under `node_modules` through its
transform pipeline with an inline sourcemap appended, so the hash never matches
and the sound simply never plays.

Your host therefore does not have to serve these assets untransformed. Do not
let a tool transform or re-encode them **in the source or in a `*-dist` repo**,
though — that is what the pin describes.

The player script is never bundled into this package's MIT code. It is only
loaded at runtime.

The notation of a score is read by [abcjs](https://www.abcjs.net/) (MIT), a
regular dependency of `open-lyric`. It is loaded with a lazy `import()` when a
score is first played or clicked. The notes it reads are played with the files
above.
