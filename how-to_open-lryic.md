# Open Lyric — how to use the library

`open-lyric` ships four framework-free components you compose on a page: two
previews, an editor, and the dashboard shell that arranges all three. No React,
no Vue, no build-time magic — you construct a class, give it a container, and
`await mount()`.

The song notation these components read is described in
[`schema.md`](./schema.md), the sheet music a preview draws in
[`how-to_open-lyric-score.md`](./how-to_open-lyric-score.md), and the player that
makes a preview's scores, strumming patterns and chords audible in
[`how-to_open-lyric-player.md`](./how-to_open-lyric-player.md), and the editor's
audio transcription in
[`how-to_open-lyric-transcript.md`](./how-to_open-lyric-transcript.md).

Scope: this document covers the `open-lyric` package only.

---

## Install

```bash
npm i open-lyric
```

`monaco-editor` (**0.57.x** — the peer range is `^0.57.0`, one minor, because
`Editor` imports some of Monaco's internal modules) is an **optional peer dependency**: `Editor`
and `OpenLyricDashboard` need it, the previews and the player do not use it. A
Vite 8 build needs it installed all the same: `open-lyric` names some of its
modules, and the build fails where it cannot find them. Its stylesheets need no
wiring — the ESM modules import the CSS they need, and those imports stay
external for your bundler to pick up.

### Requirements

- **Browser only.** The module graph touches `document` at evaluation time, so
  it cannot be imported in bare Node — use a browser or a DOM-emulating test
  environment (jsdom, happy-dom).
- **A bundler is required.** Bare specifiers (`monaco-editor/…`, `marked`, …)
  stay external and some are ESM-only.
- **Pick one module condition.** Do not mix `import` and `require` of this
  package in one app: module-level state would fork into two copies.
- **Target ESM or CJS, not IIFE/UMD.** Assets resolve through
  `new URL(…, import.meta.url)`, which IIFE/UMD output does not carry.

---

## The four components

| Class                      | What it is                                         | Needs Monaco |
| -------------------------- | -------------------------------------------------- | ------------ |
| `OpenLyric`                | The song/lyric preview — chords, sections, exports | no           |
| `OpenLyricMarkdownManager` | The plain Markdown preview                         | no           |
| `Editor`                   | The editing surface, with optional toolbar chrome  | yes          |
| `OpenLyricDashboard`       | The three-panel shell that composes the above      | yes          |

Every one of them follows the same contract:

```text
container → value / theme → mount() → unmount() / reload() → destroy()
```

and the same `on(event, handler)` subscription, which returns its own
unsubscribe function.

---

## Render a song

````js
import { OpenLyric } from 'open-lyric';

const preview = new OpenLyric({
  container: document.getElementById('root'),
  value: '```ol:Chorus\nSing [G]out\n```\n',
  theme: 'dark',
});

await preview.mount();
````

Swap the song at any time — the preview re-renders on assignment:

```js
preview.value = nextSongMarkdown;
```

Tear it down when the view goes away:

```js
preview.destroy();
```

### Seeding with a bundled example

```js
import { OpenLyric, QUIET_RIVER_AT_DAWN_EXAMPLE } from 'open-lyric';

const preview = new OpenLyric({
  container,
  value: QUIET_RIVER_AT_DAWN_EXAMPLE,
});
```

Also exported: `EXTENDED_WORSHIP_BUILD_EXAMPLE`,
`BILINGUAL_MERCY_RESPONSE_EXAMPLE`, `REFRAIN_AND_TAG_LIFT_EXAMPLE`,
`BETWEEN_THE_VERSES_EXAMPLE`, `FIRE_ON_THE_ALTAR_EXAMPLE`,
`LEAD_LINE_OFFERING_EXAMPLE`, `HIGHER_THAN_THE_MORNING_EXAMPLE`,
`MARCH_OF_GRACE_EXAMPLE`, `COMMENTED_DRAFT_TEMPLATE_EXAMPLE`,
`TWELVE_EIGHT_LANTERNS_EXAMPLE`, `MARKDOWN_DECORATION_DEMO_EXAMPLE`,
`SILENT_NIGHT_EXAMPLE`. Each of them has a score of its tune.
`SILENT_NIGHT_EXAMPLE` has two, the second one for piano.

---

## Read a song without rendering it

`getInfo()` and `getAttachments()` read the current `value` directly, so they
answer before `mount()`.

```js
const preview = new OpenLyric({ value: songMarkdown });

preview.getInfo();
// {
//   title: 'Quiet River at Dawn',
//   secondaryText: 'A Soft 6/8 Prayer · Open Lyric Team',  // subtitle · artist
//   key: 'G',                                              // the key in effect
//   metaLine: 'Key: G, Time: 6/8, Tempo: 68bpm',
//   structureLine: 'Structure: Intro - Verse 1 - Pre-Chorus - Chorus',
//   sections: [{ partName: 'Verse 1', repeatText: '', heading: 'Verse 1:' }, …],
//   attachments: [...],
// }

preview.getStructure();
// ['Intro', 'Verse 1', 'Pre-Chorus', 'Chorus', …]  — ordered part names
// (the flow only: sheet music, and song notes the Structure leaves out, are not in it)

preview.getAttachments();
// [{ title: 'demo.mp3', type: 'audio', link: 'https://example.com/demo.mp3' }]

preview.getKeys();
// every key the song can be transposed into
```

`getInfo()` returns `null` when the value has no parsable song.

---

## Transpose and display settings

```js
preview.keyNote = 'A'; // transpose; '' restores the Config key
preview.isSimplified = true; // drop chord extensions
preview.isBarsHidden = true; // hide the | bar markers in lyric lines (a progression keeps its bars)
preview.isKeyNotesHidden = true; // hide inline [chord] annotations
preview.isShowingCommentText = false; // hide the // authoring notes
preview.isShowingNotes = false; // hide the song notes under the song
preview.isShowingScores = false; // hide the sheet music
preview.isControlHidden = true; // hide the floating gear / ⋮ controls
```

**Bars.** While shown, every `|` of a lyric line sits in the chord row above
the syllable it leads, whether a chord follows it (`|[G]`) or not
(`ទោស​|សោះ`); a line of bars and no chords gets a chord row for them.
`getValue({ type: 'text' })` keeps a bar with no chord in the lyric line.

**Comments.** The `//` authoring notes inside the song's fences (the
`ol:Config` ones aside — they are strumming-pattern labels) are shown by
default, muted and verbatim: never transposed, simplified, or read as
notation. Pass `isShowingCommentText: false` to the constructor (on
`OpenLyric` or `OpenLyricMarkdownManager`) to start with them hidden. The
settings popup offers it as **Show comments**, its **Reset** turns it back
on, and changing it emits `display-change`.

**Song notes.** An `ol:Note` fence can be shown in two ways:

- **In the flow:** name it in the Structure (`IV1CN1V2CO`). It renders in
  that place like any section, with its flow index, and it is a slide in that
  place in a PowerPoint deck.
- **Under the song:** leave it out of the Structure. A note no Structure step
  names is listed after the song's sections, in a grid of its own
  (`.ol-song-view__notes`), each card marked `.ol-song-view__section--note`
  and without an index badge. A dashed divider labelled **Song notes**
  (`.ol-song-view__notes-divider`, `role="separator"`) splits that grid from
  the flow, so the notes do not read as more of the Structure. A render scoped
  to one such note has no flow to split from, so it draws no divider. The
  label follows the preview's label language. These notes are what
  `isShowingNotes` controls. It is on by default (pass
  `isShowingNotes: false` to the constructor to start with it off), and the
  settings popup offers it as **Show song notes**.

A note shows once either way: one the Structure names is never also listed
under the song. A note under the song is still a section of the song's
content. The getters include it as an entry of its own (keyed by its part
name, after the flow's parts), and it follows the song in the plain text.
`getStructure()` and `getInfo().sections` describe the flow, so they leave it
out. Changing `isShowingNotes` emits `display-change`, like the other display
settings. The standalone chrome's **Reset** turns it back on.

**Sheet music.** An `ol:Score` fence holds a score in ABC notation. Attach
`OpenLyricPluginScore` to the preview to draw its staves (see
[`how-to_open-lyric-score.md`](./how-to_open-lyric-score.md)). Without it, the
score shows as its notation.

- **Place.** The scores stand between the song's title and the card with its
  key, time, tempo and Structure, in a group of their own
  (`.ol-song-view__scores`). Each one is folded behind its title until the
  reader opens it. An open score takes the width of the preview, up to 60em.
- **Which ones.** The `Config` field `Score Notation` says which scores show,
  and in which order: `- Score Notation: Score 1, Score 2`. Without it, none
  does.
- **Key.** A score follows the key the song is shown in: its notes, its keys and
  its chord symbols. `isSimplified` and `isKeyNotesHidden` apply to the chord
  symbols over the staff, and `isShowingCommentText` to its `//` lines.
- **The switch.** `isShowingScores` is on by default. Pass
  `isShowingScores: false` to the constructor to start with it off. The
  settings popup offers it as **Show sheet music**, its **Reset** turns it back
  on, and changing it emits `display-change`.

A score is no step of the song, so `getStructure()` and `getInfo().sections`
leave it out. The getters below include it: `getElementMap()` ends with the
scores, each an entry keyed by its part name, and the plain text ends with their
notation.

The Markdown preview shows each score in the card of its fence, as it is
written: in the key of the source, not folded, and whatever `Score Notation`
says.

Font and persistence:

```js
preview.fontFamily = 'Georgia, serif';
preview.fontSize = '18px';

preview.saveSetting({ fontFamily: 'Georgia, serif', fontSize: 18 });
preview.loadSetting(); // → { fontFamily, fontSize } | null
preview.resetPreviewSetting();
```

---

## Export a song

Both getters are async and need no mount — only a DOM to stage in.

Whole song:

```js
await preview.getValue({ type: 'text' }); // plain text
await preview.getValue({ type: 'html' }); // HTML, styles inlined
await preview.getValue({
  type: 'png-image',
  width: 1920,
  height: 1080,
  backgroundAlpha: 0, // 0 → transparent PNG
  theme: 'light', // render in another theme than the screen
}); // → 'data:image/png;base64,…'
```

Section by section — one entry per part, keyed by part name, ideal for slides:

```js
const slides = await preview.getElementMap({
  type: 'png-image',
  isWithInfo: true,     // include the song's title card
  isWithKeyNote: false, // lyrics only
  isShowingIndex: false,
  width: 1920,
  height: 1080,
});

for (const [partName, dataUri] of Object.entries(slides)) { … }
```

The Config `Keywords` are left out of both getters by default. They are search
tags, not part of the song. Pass `isShowingKeywords: true` to keep them in the
text, HTML and image (on `getElementMap` they land in the `Info` entry). The
preview panel still lists them either way.

Both getters also take `isShowingNotes` (`true` / `false`) to override
whether the song notes the Structure leaves out are included. Omit it to
follow the preview. `key` can name such a note; with `isShowingNotes: false`,
that map is empty.

`isShowingScores` does the same for the sheet music. In the HTML and image forms
the scores show open, their staves drawn for the size of that export. The
getters wait for the plugin that draws them.

Scope a map to one section with `key: 'Chorus'`. Add `css` to inject rules that
apply to the export surface alone, leaving the live preview untouched. A blank
line between stanzas renders as `.ol-preview-line.ol-preview-line--blank`, so
such rules can tell it from a sung line.

What draws a picture, builds a deck or packs a Word file is loaded when it is
first used. When that fails, most often without a connection, the progress line
reads _That did not work. Check the connection, then try again._ for six
seconds, and the next try loads it again. The QR code of a share link and the
list of examples are loaded again in the same way.

### Download as Presentation

The preview's actions menu (the ⋮ button) offers **Download as Presentation**.
It opens the **Presentation options** dialog first. **Download as PPTX**
writes the deck as a `.pptx`, **Download as HTML** writes the same deck as one web page
(see [Download as HTML](#download-as-html)), and **Cancel**, Escape or a click
outside the dialog writes nothing.

At the top of the dialog, a stage plays the deck the way a slide show does.
It starts on the first slide (the title slide, when it is on) and follows the
fields as they change:

- **‹** and **›**, a click on the stage, or the arrow keys, Space, Enter,
  Page Up/Down, Backspace, N and P while the stage has the focus step through
  the slides; Home and End go to the first and last. The position reads
  `2 / 12`.
- Going forward plays the chosen **Transition**, in its Direction and at its
  Speed. Going back cuts. A click during a transition ends it.
- Picking a Transition, Direction or Speed plays it on the slide shown.
  **Replay** plays it again, coming from the slide before (the first slide
  comes from black). With _None_, Replay is off.
- A click on a slide or its caption in the list puts that slide on the stage,
  with its transition when it lies ahead. The slide on the stage is marked
  in the list and scrolled into view.
- **Present** fills the screen with the stage (or the window, where the page
  may not go full screen) and draws each slide at full size. The show starts
  from black. After the last slide comes _End of slide show, click to exit_,
  and one more step ends the show. Escape ends it at any point. It does not
  close the dialog, and neither does an Escape that comes just after.
  While it presents, the display does not go to sleep: the stage holds a
  screen wake lock (`navigator.wakeLock`), lets go of it when the show ends,
  and takes it again when the page is shown after another tab. Where the
  browser has no wake lock, or the page may not use one (an embed without
  the permission, a page that is not a secure context), the display sleeps
  as the computer is set.
- When the system asks for less motion (`prefers-reduced-motion: reduce`),
  the stage plays a transition only on **Replay**. Picking a Transition,
  Direction or Speed, stepping forward and a click in the list all cut to the
  slide, and Present starts on the slide rather than from black. The deck
  itself keeps its transition.

The stage shows the slides only when the preview can draw them; without
that, the dialog has no stage and no list.

The dialog lists every slide of the deck in a column that scrolls on its own,
numbered as the deck numbers them. The title slide comes first when it is on.
Each slide is shown as it will be exported, and a section split over several
slides shows each part (`1/2`, `2/2`). A section sung again appears again in
its place in the flow. The list redraws as the fields change; each slide keeps
its old picture, dimmed, until the new one arrives.

The title slide shows the song's title, its subtitle and the Key/Time/Tempo
line, centred over the same slide background as the lyric slides (pattern and
gradient included). Its text stays editable text in the deck. Without a Text
color, its colours are picked to read on the slide's own colour.

Under each slide sit that slide's own choices:

- **Omit content** (lyric slides): keeps the slide in the deck but leaves it
  empty, showing only the slide background. Useful for an instrumental break,
  say.
- **Notes**: opens a box for the slide's speaker notes, which the deck carries
  as PowerPoint notes, one paragraph per line. Switching it off leaves the
  notes out but keeps what you wrote for as long as the dialog is open.
- **Blank slides after** (the title slide and lyric slides): 0–10 empty slides,
  showing only the slide background, inserted right after that slide. They
  appear in the list in place, each with its own Notes switch.

Each slide is its own: omitting the first Chorus leaves later Choruses as they
are. These choices belong to the song, not to the style. **Download as PPTX**
remembers them per song (by its title, in `openLyric.powerPointSlideChoices`
in browser storage), and the dialog opens on them the next time that song is
exported. A choice is tied to a slide's place in the flow, so after a change
to the song's Structure or to Lines per slide it may land on a different
slide.

**Slide style** picks a preset that sets every field:

| Preset          | Look                                                                                                                                                                                                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default         | White outlined lines, two per slide, 64px, centred at the bottom on a see-through gradient band (95% × 40% of the slide, 70% transparent) over a grid, light theme. No card frame or section titles. With nothing saved, the dialog opens on it, with Morph moving the lyrics alone (_Text only_). |
| Classic         | The section card as the preview draws it, top-left, 48px. Lyrics only. The deck the export wrote before Default.                                                                                                                                                                                   |
| Centered        | No card, lines centred on the slide, 60px, section titles kept.                                                                                                                                                                                                                                    |
| Large lyrics    | No card or titles, centred, 84px, four lines per slide.                                                                                                                                                                                                                                            |
| Movie subtitles | White outlined text, two lines per slide, centred at the bottom of a black slide, 64px. No title slide.                                                                                                                                                                                            |

Each field can then be changed on its own. The preset reads **Custom** until
the fields match a preset again, and **Reset** goes back to Default, its Morph
included.

**Save preset**, beside the list, keeps the dialog's settings as a preset of
your own. Type a name and press Enter or **Save**. Saving under a name you
already use (whatever its capitals) saves over that preset. Your presets are
listed under **My presets**, after the built-in ones. Unlike a built-in
preset, one of your own keeps everything: the font, the picture and its shade,
and the transition with its direction, speed and Animate. Picking it brings
all of that back. While the fields match one of your presets, the list shows
its name. **Rename** then changes its name, in the same row Save preset opens
(a name another of your presets has is refused), and **Delete** removes it.
After a delete the fields stay as they are, so **Save preset** can bring it
back. Up to 50 are kept in browser storage (`openLyric.powerPointPresets`). A
picture several presets share is kept there once. If storage refuses one
(full, say, with a large picture), the dialog says so and nothing changes.

**Export presets** (shown once you have one) saves all of your presets as a
file, `open-lyric-presentation-presets.json`, pictures included. **Import
presets** adds the presets from such a file to your list. One with the name
of a preset you already have saves over it, the rest go at the end while
there is room, and the line under the list says how many came in. A file of
another dialog's presets, or one that is not a presets file, is refused. That
is how presets move to another browser, computer or editor.

Below the
preset, the fields sit in collapsible sections (Include, Layout, Colors,
Slide background, Card background, Card size, Slideshow). All start open, and
the dialog remembers which ones you closed
(`openLyric.powerPointDialogSections` in browser storage). The fields:

- **Include:** Key notes (the chords over the lyrics), Section titles, Section
  numbers (the flow-index badge), Card frame, Title slide, Song notes, Sheet
  music, Text outline, All caps.
  - _Song notes_ (on in every preset) adds the song notes the Structure leaves
    out as slides at the end of the deck, after the flow. Whatever the
    preview's **Show song notes** says, the deck follows this switch. A note
    the Structure names is a slide in its place either way. Switching it
    relists the slides.
  - _Sheet music_ (on in every preset) adds the song's scores as the last
    slides of the deck, whatever the preview's **Show sheet music** says.
    _Lines per slide_ counts one line of music (a system) as one line. With
    _Whole section_, a score goes on one slide, set as small as that takes.
  - _All caps_ sets the lyrics and section titles in capitals. The chords keep
    their case.
- **Font:** the same font picker as the preview's settings popup. It lists
  the faces the popup lists (a language plugin's `fontFaces` included),
  read again each time the list opens, or takes a font name typed in. _Use
  preview default_ keeps the preview's own font, and is the default. With no
  faces to list, it suggests a few common ones. Like the picture, shade and
  slideshow choices below, the font is not part of a preset: picking a
  preset keeps it.
- **Font size:** 24–120px, on the 1920×1080 slide.
- **Lines per slide:** _Whole section_, or 1, 2, 3, 4, 6 or 8. A longer section
  continues on the next slide. Blank lines are skipped.
- **Horizontal alignment** (Left / Center / Right) and **Vertical alignment**
  (Top / Middle / Bottom).
- **Colors:** a Color theme (_Follow preview_, Light, Dark), plus an optional
  Text color and Chord color. The title slide uses the same colours.
- **Slide background** and **Card background:** what fills the slide behind
  the card, and the section card itself. Both offer the same Fill choices:
  - _Default_ keeps the theme's own colour. Every preset starts here, except
    Movie subtitles, whose slide is solid black.
  - _Solid_ uses one Fill color.
  - _Gradient_ runs from the Fill color to a Second color: top to bottom, left
    to right, diagonal, or radial (from the centre out).
  - _Pattern_ draws dots, stripes, a grid or checks in the Second color over
    the Fill color.
  - _Glass_ (card only): frosted glass. The slide behind the card shows
    through blurred, under a light sheen tinted with the Fill color. With
    Card frame on, the pane also gets a light edge and a soft shadow.
  - _Picture_ (slide only): a picture of your own covers the slide. **Choose
    picture…** opens a file picker. The picture is scaled down to just cover
    the 1920×1080 slide and kept as a JPEG (a PNG stays a PNG), with a
    thumbnail in the dialog; **Remove** clears it. **Shade** (0–90%, 40% by
    default) darkens it so the lyrics stay easy to read. Over a picture the
    deck uses the dark palette's text colours unless you set a Text color.
    Until a picture is chosen, the slide keeps the theme's colour. The picture
    is remembered with the style. If browser storage is full, the style is
    kept without it.

  The card also has **Transparency** (0–100%), which lets the slide
  background show through it. It applies to every fill, _Default_ included,
  and thins a glass card's tint. Text and chords keep their own colours. A
  patterned slide behind a see-through or glass card makes the effect easy to
  see.

  A fill choice's unused fields don't count against a preset: picking a
  colour under _Solid_ and going back to _Default_ still reads as the preset.

  With **Card frame** off, a fill of your own covers the whole slide, while
  _Default_ leaves the card clear.

- **Card size:** Width and Height, each 10–100% of the 1920×1080 slide. At
  100% the card fills the slide. A smaller card is placed by the alignment:
  Horizontal alignment puts it left, centre or right, and Vertical alignment
  puts it at the top, middle or bottom. For example, Center + Bottom with a
  short height makes a band along the bottom of the slide. Text that does not
  fit is cut off at the card's edge.
- **Slideshow:** a **Transition** for how each slide comes on when the deck is
  presented. Every slide of the deck gets the same one. A fresh dialog starts
  on _Morph_, and _None_ writes no transition. The list holds every transition
  PowerPoint offers, in its own groups:
  - _Subtle:_ Morph, Fade, Fade through black, Push, Wipe, Split, Reveal, Cut,
    Random bars, Circle, Diamond, Plus, Uncover, Cover, Flash.
  - _Exciting:_ Fall over, Drape, Curtains, Wind, Prestige, Fracture, Crush,
    Peel off, Page curl, Airplane, Origami, Dissolve, Checkerboard, Blinds,
    Clock, Clock (counterclockwise), Wedge, Wheel, Ripple, Honeycomb, Glitter,
    Vortex, Shred, Switch, Flip, Gallery, Cube, Doors, Box, Comb, Zoom, Warp,
    Strips, Newsflash, Random.
  - _Dynamic content:_ Pan, Ferris wheel, Conveyor, Rotate, Window, Orbit, Fly
    through.

  A transition that can come from more than one way has a **Direction**: a
  side (_From bottom_, _From top_, _From right_, _From left_), a corner as
  well for Cover and Uncover, _Horizontal_ or _Vertical_, _In_ or _Out_, or
  for Split _Vertical out/in_ and _Horizontal out/in_. Each opens on its own
  default (Push comes up from the bottom, Wipe runs from the left), and a
  direction chosen for one is kept for when you come back to it. **Speed** is
  _Slow_ (2 s), _Medium_ (1 s) or _Fast_ (0.5 s); a transition outside
  _Subtle_ takes half as long again.

  _Morph_ starts each slide from the last frame of the one before: what the two
  slides share holds still, and what changed fades from one into the other.
  **Animate** is _Whole card_ (the default), where the whole slide moves —
  the card and its lyrics together — or _Text only_, where the card holds
  still and only the lyrics change (see below). Every transition but _Cut_
  offers it. Under Morph, _Text only_ fades one slide's lyrics into the next.
  Under any other transition, the lyrics before leave the way they came in —
  the transition's effect played backwards (with Push from the bottom, they
  drop back down) — and then the new slide's lyrics come on by it. The old
  lyrics' half and the new lyrics' half each take half the transition's
  length.

  Every transition is written the way PowerPoint 2010 and later write them,
  with a fade for a viewer that does not know it. Most play in any
  PowerPoint. Some need a newer one, and the dialog says so under the choice:
  - PowerPoint 2010: Reveal, Flash, Clock (counterclockwise), Ripple,
    Honeycomb, Glitter, Vortex, Shred, Switch, Flip, Gallery, Cube, Doors,
    Box, Warp and the whole _Dynamic content_ group.
  - PowerPoint 2013: Fall over, Drape, Curtains, Wind, Prestige, Fracture,
    Crush, Peel off, Page curl, Airplane and Origami.
  - PowerPoint 2019: Morph.

  Open Worship plays Morph, Fade, Fade through black, Push, Wipe, Split,
  Reveal, Cut, Random bars, Circle, Uncover, Cover and Curtains as
  themselves, and shows the others as a fade; the dialog says so for those.

Every lyric slide is a picture of the section, taken through
`getElementMap({ type: 'png-image', width: 1920, height: 1080, … })` with the
chosen options and a scoped `css`. The deck shows the song exactly as the
preview renders it, fonts included.

The slide background is kept apart from the lyrics. A Slide background of
your own (Solid, Gradient, Pattern or Picture) is drawn once, as a picture,
and set as every slide's PowerPoint background. The lyric picture on top
holds only the card and its text, and is see-through around the card. The
Default background is the deck's solid background colour, so it needs no
picture. Either way, an app that hides slide backgrounds when it shows the
deck shows the lyrics alone, over its own backdrop. The title slide and the
empty slides (Omit content, Blank slides after) have no picture of their
own: they are the slide background alone. The exception is a _Glass_ card:
its frost is a blurred copy of the slide behind it, so each lyric picture
still contains the slide background.

With Animate _Text only_ (any transition but Cut), each lyric slide has two
full-slide pictures over the background: first the card alone, then the text alone,
with each line where it is on the whole card. The card picture is drawn once
and is the same file on every lyric slide, under one shape name (`!!Card`,
which tells PowerPoint's Morph to match it). Each slide's text picture has a
name of its own (`Lyrics <slide>`), so Morph fades one slide's lyrics into
the next while the card stays put. A _Glass_ card's
picture holds the slide background it frosts, and the text picture is clear
around the text. A frameless card with the Default card background is
invisible, so it gets no card picture and the slides stay as with _Whole
card_. The title slide and the empty slides have no card picture.

Under any transition but Morph, _Text only_ is written as PowerPoint
animations rather than as the transition. A lyric slide that follows another
lyric slide has no transition of its own (whatever the deck's), so it cuts
in. On top of the card it carries a copy of the slide before's text picture
(`Lyrics before <slide>`), which plays an exit, then its own text picture,
which plays an entrance. Both start with the slide, with no click: the exit
first (_With Previous_), then the entrance (_After Previous_). Each effect is
PowerPoint's own preset that is nearest to the transition: Fade, Fly In
(from the transition's side, for Push, Cover, Uncover, Pan, Cube and the
other turning and sliding ones), Wipe, Split (also for Curtains, Doors and
Window), Shape (Circle, Diamond, Plus), Random Bars, Wheel (Clock is one
spoke), Wedge, Dissolve In, Checkerboard, Blinds (also for Comb), Strips, or
Zoom (also for Prestige, Crush, Warp, Newsflash and Fly through). A
transition with no likeness among them fades, and _Random_ picks one for
each slide. An exit is the same effect played backwards. A lyric slide after
the title slide or an empty slide still comes on with the transition, card
and all. PowerPoint's editor plays no animation, so there each of those
slides shows both text pictures, the old one over the new; the slide show,
Open Worship and the HTML export play them. The HTML export and the dialog's
stage play the same effects.

Each lyric picture carries the slide's words as its alternative text
(`descr`, PowerPoint's _Alt Text_), so a screen reader reads the slide and
the Accessibility Checker finds nothing missing: the section's name, then
the lines that slide shows, as the picture draws them — the words without
the chords over them, a `// comment` and a progression's bars as shown,
`{p:}` / `{c:}` cues left out, one line per line. The card picture, and a
picture with no words, are marked decorative instead (_Mark as decorative_,
PowerPoint 2019 and later).

The last style downloaded is remembered in
browser storage (`openLyric.powerPointSlideStyle`), and the dialog opens on it
next time.

#### Download as HTML

**Download as HTML** builds the very deck **Download as PPTX** would — the same
style, slide choices, notes and transition — and saves it as a single web
page instead, named like the `.pptx` (`Song-open-lyric.html`). It keeps the
options the way Download as PPTX does. Every picture and the viewer itself are inside
the file. Nothing is fetched, so it opens offline in any current browser and
can be mailed or copied as it is.

Each slide is laid out as in the `.pptx`: the slide background, the pictures,
and the title slide's text as real text.

- **Fonts.** A web font the page loads and the text is set in (a language
  plugin's script face, say) is copied into the file, so the text reads in it
  on a computer that has none. Only the regular weight is copied, plus bold
  when some text is bold, up to 8 MB in all. A face the page cannot read the
  file of (one installed on the computer, or one another site serves without
  letting other pages download it) is named only. The text is then set in it
  where the viewing computer has it, and in Calibri, Carlito or Arial where it
  does not.
- **Pictures.** Where the browser can write WebP, each slide picture is
  stored as a WebP when that comes out smaller, which makes a deck of lyric
  slides a fraction of the size. Safari cannot, so its pages keep PNGs. Text
  that shrinks to fit in the deck shrinks to fit here too. Each slide plays its
  transition, as on the dialog's stage. _Random_ picks a transition each time.

The page opens on the **Slides** view: the slide, with ‹ › and Replay under
it, a strip of every slide down the side, and the slide's speaker notes. Its
top bar has:

- **Grid**: every slide as a card, with a size slider and a **Present**
  button on each card.
- **Present**: the show, full screen, from black. It ends on an end screen.
  The keys: → ↓ Space Enter N or a click for the next slide (during a
  transition, they finish it); ← ↑ Backspace P for the one before; Home and
  End; a slide's number then Enter to go to it; B or `.` for a black screen,
  W or `,` for a white one; R to replay the transition; A to pause
  auto-advance; F for full screen; Esc to end. Leaving full screen also ends
  the show.
- **Presenter view**: the current slide, the next one with its transition,
  the notes (A- / A+ size them), a timer and the clock, Black and White, and
  **Audience window**, which opens a second window that shows the slides
  alone and follows the presenter.
- **Settings**: the theme (_Match the system_, Light, Dark), **Motion**, Loop
  (start again after the last slide), a progress bar, and auto-advance every
  so many seconds. They are kept in the browser (`openLyricSlideshow.v1`).
  Motion is _Match the system_ (the default), _Play transitions_, or _Reduce
  motion: cut between slides_. While motion is reduced (by the setting, or by
  the system's `prefers-reduced-motion` under _Match the system_), slides cut
  in and a show starts on its slide instead of from black. Replay (and R)
  still plays the transition.
- **Screen**: while a show or the presenter view is up, in this window and in
  the audience window, the page holds a screen wake lock so the display does
  not sleep, as Present does; browsing the slides holds none.
- **Screen readers**: the slides are drawn as pictures, so the page says each
  one in words. A polite live region announces the slide shown — _Slide 2 of
  12_, then its words (each picture's alternative text, each text box's
  lines) — whenever the slide or the view changes, and the end of a show.
  Each filmstrip button is labelled the same way, and the pictures carry
  their alternative text as `alt`.

In the Slides and Grid views, F5 presents from the start and Shift+F5 from the
slide shown; S and G switch views, P opens the presenter view, T switches the
theme, and ? lists the keys. The address remembers the view and slide
(`#view=grid&slide=3`), so a link or a reload opens there.

The viewer's own words (its buttons, menus, help and messages) are in the
language the preview's labels are in. A language plugin translates them with
the rest of the preview, and the page says its language (`<html lang>`). A
preview mounted with `adoptContainer` keeps them in English, like its dialog.

### Download as Image

**Download as Image** in the same menu opens an options dialog too:
**Download** saves the image, and **Cancel**, Escape or a click outside the
dialog saves nothing. Beside the fields is a preview of the image. It is drawn
the way the download is, and redraws as the fields change. Above it is the
image's size in pixels.

Above the fields, **Preset** works like the presentation dialog's Slide
style. It reads _Custom_ once a field moves away from a preset. Its built-in
presets:

| Preset           | Options                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default          | The options **Reset** gives, the font included.                                                                                                                |
| Square post      | 1080 × 1080, dark, the words alone (no key notes, section titles, comments, notes, sheet music, attachments or patterns), text 22px, margin 96, Shrink to fit. |
| Phone story      | 1080 × 1920, dark, the words alone, text 24px, margin 120, Shrink to fit.                                                                                      |
| Widescreen slide | 1920 × 1080, dark, the words alone, text 24px, margin 96, Shrink to fit.                                                                                       |
| Chord sheet      | The preview's width and the whole song, light, key notes, section titles, notes, sheet music and patterns but no attachments, a PNG.                           |

Every preset but Default keeps the font you chose. **Save preset** keeps
every option under a name of your own, listed under **My presets**, with
**Rename** and **Delete** beside the list, and **Export presets** / **Import
presets** (`open-lyric-image-presets.json`) as in the presentation dialog.
Picking one brings every option back. The lyric preview's and the Markdown preview's
dialogs share these presets (`openLyric.imagePresets` in browser storage, up
to 50). The Markdown dialog has no Include section, so a preset applied there
keeps its Include switches unseen.

The fields sit in collapsible sections, which stay the way you left them
(`openLyric.imageDialogSections` in browser storage):

- **Size:** _Preview width_ (the default) keeps the preview's own width and
  the whole song's height. _Square_ (1080 × 1080), _Portrait_ (1080 × 1350),
  _Story_ (1080 × 1920) and _Landscape_ (1920 × 1080) are fixed sizes, and
  _Custom_ takes a Width (320–8000) and a Height (320–16000, or empty for the
  whole song). Sizes are the image's own pixels. A fixed height pads a short
  song with the background. **Shrink to fit** (on by default) draws a long
  song smaller until the whole of it fits the height. Title, cards and text
  shrink together, and the margin keeps its size. Off, a long song is cut off
  at the bottom. The song is never drawn larger, and it stops shrinking at a
  quarter of its size.
- **Look:** a Color theme (_Follow preview_, Light, Dark; a preview in a
  Bootstrap palette keeps it), a **Font** (the settings popup's font picker,
  as in the presentation dialog; the preview's own by default), **Text size** (off follows the preview; on, 10–64px), and
  **Margin** (0–400 image pixels around the song, 48 by default).
- **Include:** Key notes (the chords and `|` bars over the lyrics), Section
  titles, Comments (the `//` notes), Song notes (the notes the Structure
  leaves out, under the song), Sheet music (the song's scores, open),
  Attachments and Strumming patterns.
- **File:** JPEG (the default) or PNG, and, for a PNG, **Transparent
  background**.

The first time, the Include switches start on what the preview is showing
(Hide Keys, Show comments, Show song notes, Show sheet music). After that the
dialog opens on
the options last downloaded with (`openLyric.imageExportOptions` in browser
storage).

The image is `getValue({ type: 'png-image', … })` with those options. The
song is laid out at half the image's pixels and drawn at `pixelRatio: 2`, so
text reads at the size a phone or a slide shows it. Hidden section titles and
the margin are a scoped `css`, and a JPEG is that PNG re-encoded. An embed can
make the same image from code with the same call.

### Adding your own export buttons

A host can put its own buttons after **Download** in these dialogs (after
**Download as PPTX** and **Download as HTML** in the presentation dialog), for example a **Save to
Documents** that files the deck in the host's own list rather than the
browser's downloads. Register one on the preview with `addExportAction`:

```js
const remove = preview.addExportAction({
  id: 'save-to-documents',
  label: () => t('Save to Documents'), // your words, shown as given
  title: 'Save it in the Documents list', // optional tooltip
  kinds: ['powerpoint'], // omit for every export dialog
  async run({ kind, blob, fileName, mimeType }) {
    await saveToDocuments(fileName, blob);
    return `Saved ${fileName}`; // the finished status; omit for "Done"
  },
});

remove(); // or preview.removeExportAction('save-to-documents')
```

Choosing the button closes the dialog the way Download does, remembers the
options the same way, and builds the very file Download would — the same
style, slide choices, notes, size and format. The file then goes to `run`
instead of being downloaded:

| Field      | Value                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `kind`     | `'powerpoint'`, `'image'`, `'html'` or `'docx'`: the file it is.                                                                |
| `blob`     | The file's bytes.                                                                                                               |
| `fileName` | The name Download would have saved it under (`Song-open-lyric.pptx`, `….jpg`, `….png`, `….html`, `Song-markdown-preview.docx`). |
| `mimeType` | The `.pptx` media type, `image/jpeg`, `image/png`, `text/html;charset=utf-8` or the `.docx` media type.                         |

The panel's progress line shows the button's label while `run` works, then
the string `run` returns (or resolves with), or **Done** when it returns none.
If `run` throws or rejects, the line reads **Export failed** and the error goes
to the console; `run` is never retried.

- `kinds` picks the files: `'powerpoint'` is the `.pptx` of Download as
  Presentation, and `'image'` is Download as Image, on both the lyric preview
  and the Markdown preview (`OpenLyricMarkdownManager` has the same
  `addExportAction`). `'html'` is the slide show page Download as HTML writes
  (the fonts, pictures and words as described above). An action gets it only
  when its `kinds` lists `'html'`: leaving `kinds` out means `'powerpoint'`
  and `'image'`. Each kind it lists is a button of its own, so an action
  listing `['powerpoint', 'html']` shows twice in the presentation dialog,
  after Download and after Download as HTML. Give it a label that says which
  file it saves.
- `'docx'` is the Word document the Markdown preview's **Download as Docx**
  writes (see [Download as Docx](#download-as-docx)), and it too goes only to
  an action that lists it. That download has no dialog, so each such action
  is an item of its own in the ⋮ menu, right after Download as Docx, built
  each time the menu opens. Choosing it builds the same document and hands it
  to `run`. This holds for the standalone preview and for the Markdown panel
  of `OpenLyricDashboard` alike: add the action to
  `dashboard.openLyricMarkdownManager`. An item whose action was removed
  after the menu opened does nothing.
- `label` and `title` are your own text. They are never translated by the
  preview, so pass them already in the reader's language. A function is called
  each time a dialog opens, so a host that changes language stays current. An
  action whose label comes out empty is left out of that dialog.
- Buttons appear in the order the actions were first added. Adding another
  action with the same `id` replaces it in place; the old action's remover
  then does nothing.
- The list is read when a dialog opens: a dialog already open keeps the
  buttons it opened with.
- `getExportActions(kind?)` returns the actions added, those for one dialog
  when `kind` names it.

### Printing through the host

**Print** in a preview's ⋮ menu (on `OpenLyric` and `OpenLyricMarkdownManager`
alike, standalone or as a panel of `OpenLyricDashboard`) writes the song into
a window of its own,
light-themed, and prints it there. A page that may open no window, such as a
sandboxed frame, gets _Pop-up blocked_ instead. Such a host assigns `onPrint`,
and Print hands it the page rather than opening a window:

```js
preview.onPrint = async ({ html, fileName, title }) => {
  await openInBrowser(fileName, html); // your own way to print it
};
```

| Field      | Value                                                      |
| ---------- | ---------------------------------------------------------- |
| `html`     | The whole print page. It prints itself once it has loaded. |
| `fileName` | A name for it, from the song: `Amazing-Grace-print.html`.  |
| `title`    | The song's title, or `''`.                                 |

The page needs nothing from the preview's own page:

- Its style sheets are written into it. Each is asked for as a `<link>` asks
  (`Accept: text/css`), and only an answer served as `text/css` (or with no
  type) is written in.
- The fonts the song is set in are embedded, the way Download as HTML embeds a
  deck's (see [Download as HTML](#download-as-html)).

A sheet or a font the page cannot read stays linked or named, as it was.

On paper the song keeps the face it is drawn in on screen, whether that comes
from the Font family setting or from the page around the preview. The window
Print opens does too.

Sheet music is drawn anew for the width of the page, and every score of the
lyric preview shows open. The window opens on the click and fills once the
staves are drawn.

While `onPrint` works, the progress line reads _Preparing print_, then _Sent
to print_. If it throws or rejects, the line reads _Print failed_ and the
error goes to the console. Leave it `null`, the default, to print in a window.

The dashboard's panels read it from the component the panel shows: set it on
`dashboard.openLyric` for the lyric panel's Print and on
`dashboard.openLyricMarkdownManager` for the Markdown panel's. Their page and
`fileName` are named as the panel's other exports are (after the document's
file name, or the song's title [while nobody has named the
file](#a-new-song)), and the lyric panel's leaves out the
controls a plugin added (`data-ol-plugin-ui`).

The Markdown preview's **Go to Markdown Doc** is a plain link (`<a
target="_blank">`) to the Markdown guide. A frame that may open no window
still follows a link the user clicks, or hands it to its host.

---

## The Markdown preview

```js
import { OpenLyricMarkdownManager } from 'open-lyric';

const markdown = new OpenLyricMarkdownManager({ container, value: text });
await markdown.mount();

markdown.getRenderedHtml();
markdown.getImageList();
markdown.getInfo();
```

### Download as Image

The Markdown preview's `⋮` menu has its own **Download as Image**, which
opens the same options dialog as the lyric preview's, minus the Include
section: it draws the document as the panel shows it. The fields are Size
(with Shrink to fit), Look (Color theme, Font, Text size, Margin) and File,
with a live preview beside them. The dialog opens on the options last
downloaded from a Markdown preview, kept apart from the lyric preview's
(`openLyric.markdownImageExportOptions` in browser storage). An empty preview
downloads straight away, without the dialog.
Export buttons added with `markdown.addExportAction({ kinds: ['image'], … })`
show here, after Download (see "Adding your own export buttons").

### Download as Docx

The standalone Markdown preview's ⋮ menu has **Download as Docx**, which
downloads the rendered document as a Word file, `<title>-markdown-preview.docx`,
named from the document's title as the image is. It has no options dialog:

- Headings, paragraphs, lists, quotes, tables, links and code come through.
  Each `ol:` fence card becomes its title in bold, then one paragraph per
  rendered line: Config entries as `Key: value`, chords in bold, a strumming
  pattern as written.
- A score whose staves a plugin draws comes through as pictures, one for each
  line of music, so a page can break between two. Without such a plugin it is
  its notation, line by line.
- Elements a plugin marked `data-ol-plugin-ui` are left out, as in Print.
- The text is set in the preview's font, under the name the face goes by
  outside the page (a plugin's `language.fontNames`, else the family itself).
  Code is set in Consolas.
- The file carries that font when the page loads it as one TrueType file
  (`@font-face`, `format("truetype")` or `.ttf`) whose `OS/2` `fsType` allows
  embedding: its regular face, obfuscated in the document as Word embeds
  fonts, so the document reads in it on a computer without it. Word draws
  bold from it. Its font key is written in capitals, the form the format
  defines; LibreOffice uses an embedded font only then. A face the computer has installed, a WOFF/WOFF2 or
  PostScript-outline file, a face split into `unicode-range` pieces, a
  restricted font, or a file past 4 MB is only named, and a computer without
  it shows Word's own substitute. The app pages' Download as Docx does the
  same.
- The file's properties (Word's File › Info) come from the song when the
  document has an `ol:Config`: its Author is the `Artist`, or else the
  `Lyricist` and `Composer`; its Tags are the `Keywords`. Without them the
  Author is the app and the Tags are `markdown,docx,open-lyric`.

`docx` is loaded on the first download, not before. While it works, the
progress line reads _Building Docx_, then _Starting download_, or why it failed. An empty preview reads _Markdown preview is empty_ and downloads
nothing. Actions added with `markdown.addExportAction({ kinds: ['docx'], … })`
are menu items after it. The app pages keep their own Download as Docx, with
its file-name field, and list the same actions after it (the file named as
that field says).

### Editing one line where it stands

On a surface that also has an editor, clicking (or tapping) a line of a section
turns that line into a field holding its words, with the cursor where you
clicked; a tap of a finger means a word, and has the cursor behind it. **OK**,
`Enter` after typing, or a click on anything else writes that
one line back as one undo step; a click elsewhere also does what it was aimed at,
so a word in the next line opens that line with the cursor in that word. `Escape` or
**Cancel** puts the line back, and if you had changed it a message offers
**Restore**. Until something is changed, _Tap a line to change or move it_ stands at
the start of the panel's tool row (_Click a line …_ with a mouse). Emptying a line
removes it, and a pasted text of several lines becomes several lines. A chord in the line is still a control of its own, and
dragging over words still selects them. Words in an open field can be selected
past its edge: it stays open.

The chords of the line are not in the field, and a note under a line that has some
says _The chords stay over their words._ Each one keeps the letter it stands on. Where words are
replaced it goes by syllables, and where a word is taken out its chord goes on to
the next one, unless that has its own. A chord can still be typed there, `[G]`:
it is one from then on, and counts instead of the one that was at its place. What
is not a chord is shown and can be mended (`[Chorus]`, `{c: softly}`, `(2x)`), and
so is a line that has no words, only chords, and a comment. The pencil of a
section opens its whole text, with every bracket.

When the page is hidden, as by another app on a phone, the words of an open field
are written and the field stays open. A field that was emptied is left as it is,
so that its new words can be fetched.

**Add a line** at the end of every card opens the same field for a new line.
There `Enter` or **Next line** keeps the line and opens the next; `Enter` on an
empty one stops.
In a part that is played, such as an `Intro`, names of chords and nothing else,
`G C D`, become a row of chords, `| G | C | D |`.

Beside **OK**, **Cancel** and **Add chords** are the buttons for the line that is
open:

- **Sing twice** puts `(2x)` behind the words, and **Sing once** takes it away; for
  a row of chords they are **Play twice** and **Play once**.
- **↑ Move ↓** moves the line up and down in its section. It stays open, takes
  along what has been typed in it, and each press is one undo step. The arrows stay
  where they are pressed, and the other lines go past them. Over a phone's keyboard
  only they and **OK** are left of the form meanwhile, so that the lines around it
  are in sight; a tap on the words brings the other buttons back. The only line of a
  section does not have it.
- **Remove line** takes the line out. One that is gone, emptied or removed, can be
  brought back with **Undo** in the message.
- **⋯ More** (_split, join …_) opens a menu: **Split the line before “…”**, **Add a
  line above**, **Add a line below** and, where there is one, **Join with the line
  above**. A click beside it closes the menu alone, and the line stays open.

**Split the line before “…”** makes two lines of the open one. It names the word that
will begin the second: the one you tapped, or the one the cursor is in now. A chord
goes with its word, and a row of chords is parted at a bar. Without anything to
part the menu does not have it. With a mouse or a keyboard `Enter` does the same
where the cursor has just been put, by a click or an arrow key; in front of the
line or behind it, it opens an empty field there, and after typing it is for being
done, as the phone's key always is. `Shift+Enter` breaks the line at the very
cursor, inside a word too, and `Backspace` before the first letter joins the line
with the one above; one that is held down stops there.

From the keyboard each card is one Tab stop: the up and down arrows go from line
to line, and `Enter` or `F2` opens the one that has focus. A double-click still
goes to the line's place in the text panel while that panel is open. Sheet music
and `ol:Config` have their own controls instead.

A double-click anywhere on the page counts once: the second click does not press
what has come under the pointer meanwhile, nor close what the first one opened, nor
take back a tick.
On a word it opens the field with that word selected, without the space or the
invisible break behind it, so that typing replaces the word alone. Buttons that
are pressed again and again, such as **+**, **Faster** or **Move down**, count
every press.

On a phone, the field that is open is kept above the on-screen keyboard, and a line
of the song has the lines before and after it in sight, too, where there is room for
them. This is so for every form in the panel, and the **OK** and **Cancel** of a tall one,
such as a whole section's text, stay in view. Where the keyboard leaves room for
little more than the field, a message stands over the panel's tool row. In a slim
panel a line that takes two rows has the second one further in, so that it does
not look like another line. In a script whose letters take
several characters, such as Khmer, a tap puts the cursor before or after a
letter, never into it. Where words are parted by a space without a width,
`Backspace` right after it takes the letter before it along, so that every press
takes away something that is seen; a space that was only just typed goes alone.

On an Android phone, **Back** closes what is open, one thing at a time: a menu
or popup, then the field that is open, whose text is written first, then the
view the song is edited on. With nothing open it leaves the page, as always.
This takes a browser with `CloseWatcher`, such as Chrome.

### Editing the text around the cards

The Markdown between the sections — a heading, an introduction, a note — is
edited in place too. Click it, or the pencil after it, and a field opens with
its words, without the Markdown marks. What the text is (text, a heading in
three sizes, a bulleted or numbered list, a quote) is a choice under the field,
_Kind of text:_, and **B** and _I_ (`Ctrl/Cmd+B`, `Ctrl/Cmd+I`) make the selected words, or the
word the cursor is in, bold or italic. `Enter` starts a new line, or saves a
heading; `Ctrl/Cmd+Enter` or **OK** writes the text as one undo step; **Delete**
takes it out, with **Undo** in the message. A table, a block of code and a list
inside a list open as they are written, marks and all.

These texts stand on this page only: the song in the lyric preview does not have
them. Where both previews are on the page, the form has a choice for it under the
field, **On the finished song**. **Here**, between two parts that are sung, makes an
`ol:Note` of the words, which is a step of the song order; **Under the title** adds
them to the `Description`; **Below the song** makes an `ol:Note` that no step names;
and **Not shown** leaves them on this page. **OK** then writes them there instead of
here, without the Markdown marks, as one undo step. A new text begins with what
goes with its place: above the first part it goes under the title, after the last
one below the song, and between two parts it is shown there. A heading, or Markdown
that is typed (a quote, a table, a link), stays on this page. Whoever has chosen
**Not shown** has it with the next text again. When a text stays on this page and
nobody chose that, the message says, once a visit, that the finished song does not
show it, and has a button that puts it there, such as **Show it under the title**. A
heading that says the song's title is not asked, since the song shows its title.

A heading above the song often says the song's title once more. While it says the
same as `Title`, the two are one: a new title typed into the heading is written to
`Title` as well, and the other way round, as one undo step. A message says so,
with **Undo**.

**Add text** opens the same field for a text the song does not have yet. It
stands above the first card (or after the text that opens the document) and beside
each **Add Lyric**. `Enter` in a new heading goes on to a text under it.

Between any two cards is **Add here**, which shows while the pointer is over the gap,
and always on a touch screen. It asks what to add there: the next verse, a chorus or a
bridge if the song has none, **Other part…**, which opens
[the form for a part](#adding-renaming-and-removing-a-section-from-the-preview) with
that place, or **Text or remark…**, which opens the field for a text. What is chosen
goes to that place on the page and in the song order.

### Plain words beside those of the notation

For readers who have never seen a song's text, the Markdown preview says in small
print what `Config` (_about the song_) and `Structure` (_song order_) are, what
is found behind **Add Config** (details that the song does not have yet, such as
_Tempo, who wrote it, recording …_), **Add Lyric** (_Verse, Chorus …_) and **Add text**
(_Remark, Heading …_), and, where there is
room, what the tag beside a card's name is for (_rename_). The list of **Add
Config** has such words for every detail whose name tells little, as `Lyricist`,
_who wrote the words_, and the list of section types for the parts that only
musicians have a word for, as `Vamp (a few chords, over and over)`. They are part
of the controls: no export has them, and neither has a read-only embed.

### What you type is kept

An open field survives a redraw of the panel, with its text and cursor. Opening
another field or section writes the one you leave. **Save**, **Download**,
**Share**, exporting, printing, hiding the page and leaving it all write what is
still in an open field first. If the section you were typing in has gone in the
meantime, a message offers the text for copying. A line holding only ` ``` ` is
refused, because it would end the section; so is a text around the cards that
opens a ` ``` ` block without closing it, which would swallow the sections under
it. Its field turns red and comes back into sight with the cursor in it, whatever
button asked for it, and **Save** or an export waits until it is put right. While
such a text, or lyrics pasted into an empty page, are in no document yet, leaving
the page asks first.

### Editing a section from the rendered card

On a surface that also has an editor — `OpenLyricDashboard`, or the full
three-panel shell — every rendered section card carries an edit pencil at the
right end of its header. Clicking it replaces that card's body with a split
editor: on the left a textarea holding the section's own Open Lyric source
lines, on the right a live preview of that text, rendered as the card will
render it once saved and updated as you type (sheet music redraws after a short
pause). Above it stands _How it will look_. On a narrow panel it sits under the
textarea, and is left out as long as it would only repeat the words, that is, until
there is a chord or a mark in them. **OK** writes
the textarea back into the document (one line per lyric line, added and removed
lines included) and the panels re-render from the new text, **Cancel** or
`Escape` discards, and `Ctrl`/`Cmd`+`Enter` saves — plain `Enter` inserts a
lyric line. One save is one undo step. `ol:Config` has no pencil: its fields are
edited through their own controls.

A line under the textarea says that each line there is one line of the song, and,
as soon as there is a chord, that `[G]` stands right before its syllable.

Under the textarea, **Insert chord** opens a chord panel so a chord never has to
be typed by hand: the chords the song already uses, the eight that go with the
`Config` `Key` (ten common ones without a `Key`), and a builder (root note, chord
type — major, `m`, `7`, `m7`, `maj7`, `sus2`, `sus4`, `add9`, `6`, `dim`, `aug` —
and an optional bass note).
A tap puts the chord at the textarea's cursor in the notation the section
needs: `[G]` before the syllable in a lyric section, a bare space-separated `G`
in `Instrumental`/`Interlude`, per line in `Intro`/`Outro`/`Turnaround`
(bare on a line that already reads as a progression), and `"G"` before the note
in a `Score`. With the cursor on an
existing chord, the tap replaces that chord instead of adding a second one. The
chord goes into the textarea only — the document changes on **OK**, and
**Cancel** discards it with the rest of the edit. `Escape` closes the chord panel
first, then the editor.

### Editing a score as sheet music

On the same surfaces, with an `OpenLyricPluginScore` attached to the Markdown
preview, a `Score` card has a second button left of its pencil: **Edit Score 1
as sheet music**. It opens the score editor in a popup over the preview, where
the notes are written on the staves. **Apply** writes the score back into its
`ol:Score` fence as one undo step; **Cancel** leaves the document alone.
Without the plugin there is no such button, and the pencil edits the notation
as text. [`how-to_open-lyric-score.md`](./how-to_open-lyric-score.md) describes
the editor.

### Adding chords by tapping

On the same surfaces, **♪ Add chords** at the end of a section card opens a
palette along the bottom of the preview. Tap a word of any line and it is
marked; tap a chord and it is written over that word. No word is marked before
you tap one: a chord that is tapped first waits, and is written over the word you
tap next. The palette stays open for the next one, and each chord is one undo
step.

- **Where it goes** — in front of the tapped word, or of the tapped syllable in
  a language whose plugin has a
  [`syllablePattern`](#what-a-language-plugin-changes-in-a-preview). A tap in the
  empty row above a word means that word, and one behind the last word the end of
  the line. **←** _Word_ **→** goes to the syllable before or after, also inside a
  word that a tap takes as a whole, and takes a chord that is there along.
- **Which chords** — the eight that songs in the `Config` `Key` are mostly
  played with, then the others the song uses. In `G` they are `G`, `Am`, `Bm`,
  `C`, `D`, `D7`, `Em` and `D/F#`; in `Am`, `Am`, `C`, `Dm`, `Em`, `E`, `E7`, `F`
  and `G`. A song without a `Key` is offered ten common ones: `C`, `D`, `E`, `F`,
  `G`, `A`, `Am`, `Bm`, `Dm` and `Em`, and **Choose key** beside them writes the
  `Key` into the `Config`. **Other chords** opens the root / type / bass builder.
- **A chord that is there** — a tap on it, or on its word, takes it. Another
  chord then replaces it, and **Remove chord** takes it out.
- **The next verse** — a section without a chord, when another of its kind has
  some, offers **Use the chords of Verse 1**. They go line by line on the same
  syllables, with their bars, as one undo step. It is the first one with as many
  sung lines that gives them; a `Final-Chorus` takes them from the `Chorus`.
  Syllables are read from the spelling, and a line that is longer or shorter is
  counted from its nearer end (phrase by phrase in a language that has spaces
  only between phrases), so a chord may stand one syllable off: look them over.
  Words are never changed.
- **A row of chords** — in `Intro`, `Outro`, `Turnaround`, `Instrumental` and
  `Interlude` each tap adds a chord at the end of the row: `| G | C | D |`. A new
  section of these opens with the palette.
- **From the keyboard** — left and right go from one place a tap picks to the
  next, up and down from line to line. `Escape` closes the palette, as **OK**
  does, and so does any other control in the preview.

The field a line is edited in has **♪ Add chords** as well: it writes the line
and opens the palette on the word the cursor is in. **Edit words** in the palette
goes the other way. A `Note` and a `Score` have no palette.

On a low page, such as a phone held sideways, the palette is one row, and the top
bar of the dashboard is hidden until **OK**. On a page narrower than 320 px,
which is a phone with enlarged text, the palette has no **Edit words** (a tap on
the line after **OK** does the same), and while a song is edited the top bar
has only its menu, **Save** and **Done**.

### Problems on the cards

On the same surfaces, the markdown preview shows what the checker finds where it
is: a row under the line or the song detail, with one sentence and the buttons
that put it right.

| The row says                                             | Its buttons                     |
| -------------------------------------------------------- | ------------------------------- |
| “Gxyz” is not a chord.                                   | Change to G · Edit              |
| A chord in this line has no closing bracket ].           | Add it · Edit                   |
| The song order has Verse 3, but there is no Verse 3 yet. | Add Verse 3 · Remove it         |
| “H” is not a key.                                        | Choose (opens the list of keys) |
| Another section is named Chorus too.                     | Rename · Delete                 |
| “Strophe” is not the name of a section.                  | Choose a name                   |
| Verse 1 has no end mark.                                 | Add it                          |

- **At the top** — a line says how many there are. **Show** goes to the first
  and, pressed again, to the next; **Fix 3 at once** writes every correction the
  checker itself can make, as one undo step. It never replaces words of the
  song: `[Chorus]` typed as a chord is left to **Edit**.
- **On a folded card** — a mark on its title.
- **While the song is typed in the text panel** — the rows wait for a pause. A
  detail that was only just added is not called empty until the next change.
- **On a `Score`** — the first three, above the music, in the checker's words.
- **A section that `Structure` leaves out** — says that it is not in the song
  order, so not in the finished song, and **Add it** puts it where it belongs. It is no
  mistake: the row is grey and not counted. `Note` and `Score` have none.
- **A section with a name of its own** (`ol:Strophe`) — has the card, the pencil
  and the bin of any other. It cannot be part of `Structure` until it is named.
- **A section left open** — is the only thing shown until it has its end, since
  everything after it is read as part of it.

A page of text without any `ol:` section has no rows, and no export (image,
print, Word) ever has them.

### Changing a chord by clicking it

On the same surfaces, a chord in the markdown preview is itself a control.
Clicking one opens a popover above or below its line, which stays in sight: where
neither side has the room, the song is scrolled. In the popover are:

- **the chords to change it to** — those of the `Config` `Key`, then the others
  the song uses, as in the palette of **♪ Add chords**. **Other chords** opens
  the root / type / bass builder, started from the chord being changed (so `G` →
  `Gm7` is a tap on `m7` and one on **Change to Gm7**). The chord keeps the
  notation it was written in: `[G]` in a lyric line, a bare `G` in a progression
  line.
- **←** _Move_ **→** — for a chord over words, move it one syllable back or on; a
  bar that leads it goes along. The popover stays where it is, so a few presses
  on the same button move the chord a few syllables. It does not pass another
  chord.
- **Add leading bar** / **Remove leading bar** — for a bracketed chord, puts a
  `|` directly in front of it (`[G]` → `|[G]`) or takes away the bars that lead
  it (`|[G]`, `||[G]` and `| [G]` all become `[G]`). Small print under the button
  says what it does, _a new bar starts here_. The popover stays open on
  the chord afterwards. A progression line's bars are its own notation, so a
  bare chord has no such button.
- **Remove chord** — takes the chord out and leaves the lyric (and any bar that
  led it) in place.

Where the change goes depends on where the chord was clicked:

- **In a section card** — straight into the document, as one undo step per
  change. No editor has to be opened. While a section editor, a rename form or a
  `Config` text field is open in the preview, the cards' chords go back to
  showing their chord diagram on a click, so an unsaved draft is never lost to
  the re-render.
- **In the live preview of an open section editor** — into that editor's
  textarea, so it is saved or cancelled with the rest of the edit.

The **×**, `Escape`, a second click on the chord, or a click anywhere else closes
the popover. A mouse that rests on a chord for half a second still shows its
diagram, unless a list, the popover or the palette is open: the chords are on the
way to what is clicked, and a diagram covers the lines below its chord. Chords in
the lyric preview, and on a read-only embed, are not editable: there the diagram
shows at once, and on a click. In a dashboard with **Edit song** (see
[From reading to editing](#from-reading-to-editing)), the diagram in the lyric
preview has a **Change** button: it opens the Markdown preview with this popover on
the same chord, or, from the key under the title, with the list of keys. Sheet
music draws its chord symbols on the staves, so those are changed in the notation,
or in the score editor.

A read-only embed — a bare `OpenLyricMarkdownManager` with no editor behind it —
renders the same cards without the pencils and without the score editor's
button, and they never appear in a printout or an exported image.

### Starting a song from a blank preview

When the document is empty (or only blank lines), the markdown preview shows a
card instead of nothing, **New song**, which asks how the words get there: **Type
the words** or **Paste lyrics**.

**Type the words** writes the smallest song the notation accepts — an
`ol:Config` fence with only the two required fields (`Title` filled with a
placeholder, `Structure: V1`) followed by an empty `ol:Verse 1` — and opens the
**Title** field's editor with the placeholder selected, so typing replaces it.
Saving the title goes on to the first line of the verse, and where the preview
stands in the song's place, as on a phone, the `Config` card is folded with it, so
that the verse is in sight. The starter validates
with no diagnostics, the write is one undo step, and nothing is written if the
document stopped being blank in the meantime. Optional fields are added
afterwards from the Config card.

**Paste lyrics** is for words that exist already. It opens a field that takes
them as they are, and **Make the song** writes the song they are, as one undo
step:

| In the pasted text                                                             | In the song                                                                                  |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| A line by itself at the top                                                    | `Title`; without one, the Title editor opens                                                 |
| `Verse 1`, `[Chorus]`, `(Bridge x2)`, `Pre-Chorus:`, `## Outro`, `Ending`      | That section, and its place in `Structure`                                                   |
| `Chorus` with nothing under it, or the same words again                        | Only another step of `Structure`                                                             |
| `Chorus` with other words                                                      | `Chorus 2`                                                                                   |
| `1.` or `1` above or before a stanza, as in a hymnal                           | `Verse 1`; what stands between them without a number is the `Chorus`                         |
| `Strophe 1`, `Strophe 2`: any other word that counts up above the stanzas      | `Verse 1`, `Verse 2`                                                                         |
| No names at all                                                                | An empty line starts a new verse; a part that comes back with the same words is the `Chorus` |
| A row of chords above a line, or `[G]` in it                                   | `[G]` before the letter it stands over; a bar line in an `Intro`, `Instrumental` …           |
| `x2`, `(2x)` at the end of a line, or on a line of its own                     | `(2x)` on that line, or the section twice in `Structure`                                     |
| `Key: G`, `Capo 2`, `Key - G \| Tempo - 72 \| Time - 4/4`, `Words by …`, `© …` | Their fields in `Config`                                                                     |
| ChordPro (`{title: …}`, `{soc}`, `{comment: Bridge}`)                          | The same                                                                                     |

What it cannot place, such as the licence text under a SongSelect sheet, goes
below the song as text, so nothing that was pasted is lost. When the song has its
title, the `Config` card is folded afterwards, so that the words are in sight. The
field keeps the
words: **Undo** and **Paste lyrics** again brings them back to be changed. An
attached language plugin whose labels are in the script of the words adds its
locale to `Locales`, and the names it has for sections and fields are
understood too. **Parse from Raw Text** in the page's menu reads the same.

A page that has text but no `ol:` section shows the same card below its text.
Both buttons then write the song under the text, and a heading above it is the
`Title` when the song has none of its own. When the text has two lines or more
to sing, a third button, **Make a song of this text**, turns the page itself
into the song.

In an `OpenLyricDashboard`, the card of an empty page also lists the songs that
were left unsaved, newest first, under **Kept drafts** (see
[Persistence](#persistence)). A tap opens one.

The card is a control, not content: export and print treat a blank document as
empty, and the status line counts no error for it. A read-only embed — a bare `OpenLyricMarkdownManager` with no editor
behind it — renders a blank document as blank.

### Adding, renaming and removing a section from the preview

Between the `ol:Config` card and the first section card sits an **Add Lyric**
button. It lists what a song mostly gets next — the next verse, and a `Chorus`, a
`Bridge` and an `Intro` as long as the song has none — each with the place where it
will be sung, such as _It comes after Chorus_. One press adds it. **Other part…**
opens a form with two controls — the section type (every fence the
notation defines, the usual ones first: `Verse`, `Chorus`, `Pre-Chorus`,
`Bridge`, `Intro`, `Outro`, then `Vamp`, `Instrumental`, `Final-Chorus`, …) and a
number, which is hidden for the types
that cannot be numbered. The first section of a type is offered without a number
(`ol:Chorus`), except a verse (`ol:Verse 1`); later ones get the lowest that is
free, where one without a number counts as the first (`ol:Chorus 2`). The button
names what comes of it. A list, **Place**, has every place of the song order, such as
_Between Verse 1 and Chorus_, and says where a part of that kind goes until another
one is picked.

Either way an empty fence is written where the part is sung (last, where the sections
do not stand in the order they are sung), and the next thing you do is type: the new
card opens with an empty line, and **Next line** or `Enter` goes on to one more. An
`Intro` or another part that is played opens with the chords to tap instead, and a
`Note` with the field for its whole text. The same edit puts the section into `- Structure:`: an `Intro` first, a
verse after the verse before it and what answers that one, anything else before a
closing `Outro`, else last. What answers a verse is the `Pre-Chorus`, `Chorus`,
`Post-Chorus` or `Refrain` sung after it. It comes after the new verse, too:
`V1C` becomes `V1CV2C`. A tick in the picker, **Chorus comes after it, too**, says so
and can be taken out; the list of **Add Lyric** adds it without asking. A message
says where the section went, such as _It comes between Chorus and Verse 2_, and
offers **Undo**. **New verse or other part…**, last in the lists of the song order
(see `Structure` below), opens the same form with that very place. A
`Note` is left out of the order, and shown below the song, unless a place before the
end is picked for it. An order that cannot be read is left as it is, and has no
places to pick. A second **Add Lyric** button follows the last card. A `Score` has no place in the song
order. It joins the `- Score Notation:` list instead, in the same edit, so that
the lyric preview shows it; the first score of a song brings that field with
it. A song that has scores but no such field hides them, and stays that way.

Every section card but `ol:Config` also carries a rename tag beside its title.
It opens the same picker over that section's current name, so `Verse 1` becomes
`Verse 3` — or `Bridge` — by picking rather than typing. A rename rewrites the
fence's ` ```ol: ` line _and_ every `- Structure:` step that named the old
part, repeat counts included, as a single edit and a single undo step; a name
another section already has is refused in the picker before anything is written.
`- Score Notation:` follows a renamed score the same way. A section that becomes
a `Score` is taken out of the song order, and the picker says so first.

Each card also carries a bin, last in the header. It asks before anything is
written, _Delete Verse 1?_, and says what else goes where one would not expect it:
_It goes out of the song order, too (2 times)._ **Delete** removes the fence _and_
every `- Structure:` step that named it, as a single edit and a single undo step.
**Leave it out for now, keep it for later** takes out the steps alone, for a verse
that is not sung this time. `Escape`, **Cancel** or a click outside
dismisses the question.

Where a step that goes leaves the same part on both sides of the gap, that part is
sung once there: `V1CV2C` without `Verse 2` becomes `V1C`. The message says so,
_Chorus is sung once, not twice in a row_, and has a button for the other answer,
**Chorus twice**. Around a part without words, such as a `Solo`, both stay: the
two merge and their repeat counts add up (`CSC` becomes `Cx2`), because the
notation spells a part sung twice as a repeat rather than as two tokens in a row.
The message then says how often the part comes in a row, and has **Only once**.
Emptying the song order entirely leaves `- Structure:` with no value, as every
song has that line.
A deleted score also goes from `- Score Notation:`, and the question says so. The
last one takes that line with it, since the field may not be empty.
`ol:Config` has no bin — every song has exactly one.

Same availability rule as the pencils: a read-only `OpenLyricMarkdownManager`
embed shows none of these controls, and none of them reaches a printout or an
exported image.

### Editing a `Config` field from the rendered card

Folded, the card says what the song is called, its `Description`, `Key`, `Capo`,
`Time` and `Tempo`, two more of its fields, and, behind _Song order_, that order in
the colours of the
finished song (`Verse 1 → Chorus ×2`), with **+ Add** at its end for one more. The two are `Attachments` (_Link:_ and the
name of the only one, _Links (2):_ and the names of several, as far as a row takes
them) and the field that was written last, else the
first ones of the card. Each of them is changed right there: a click
on the key, the time or the tempo opens its list, one on a part of the order the menu
of that part, one on the only link its form, and **+ Tempo, who wrote it, recording …**
the list of **Add Config**. Its words are three of the details that the song does not
have yet; one that has a link gets _one more link_ among them. For a text such as the title, which has the tag and the
word _rename_ that the names of sections have, the card opens with the field ready
to type, the cursor at the word that was clicked, and folds again with **OK**. A
click beside the words opens the card.
**Edit song** folds it when it opens the preview (see
[From reading to editing](#from-reading-to-editing)); in a preview beside the song
or on its own it is open.

The `ol:Config` card edits field by field rather than as a block. `Key`, `Time`,
`Tempo`, `Locales`, `Structure`, `Score Notation` and `Attachments` each open
their own picker,
and the free-text fields — `Title`, `Subtitle`, `Description`, `Artist`,
`Lyricist`, `Composer`, `Translator`, `Copyright`, `Publisher`, `CCLI`, `Capo`,
`Duration`, `Theme`, `Genre`, `Style`, `Keywords`, `Scripture`, `Year`,
`Melody`, `Album`, `Songbook` and `Version` — are edited in place: click the value (or the pencil beside it, which is what a
keyboard reaches) and it becomes a
text input holding that field's source value, with the cursor at the word that
was clicked. **OK** or `Enter` writes the one
source line back, **Cancel** or `Escape` discards, and one save is one undo
step. Clearing the input takes the field's line out of the song, and the message
that says so has **Undo**; only `Title` keeps its line, as every song has one. A
field that the text has without a value shows an "Add <field>" prompt in its
place.

**Add Config** lists the fields the song does not have yet, with `Key`, `Tempo`,
`Time`, `Capo` and `Attachments` first; a song that has links can have _one more
link_ there. The one that is chosen opens at once: a text field in
the place the field will have, or a picker at the button. The song gets the line
with the first value, as one undo step, so leaving without one changes nothing.
`Strumming Patterns` has one bar of rests to begin with. Fields that take one
form only show it while they are empty, such as "Such as 4:30" in `Duration`.

`Key` says what key the song is in. When the song has chords or sheet music, a tick
above the keys, **Change the chords, too**, is set: they move to the new key with it,
as one undo step, and a message says so. Without the tick only that one line is
written, for a key that was wrong. Trying several keys in a row counts from the
first. From major to minor the chords stay as they are.

`Tempo` opens a slider, from _40 slow_ to _fast 240_, with **−** and **+** beside the
number of beats a minute, for a tempo that is one beat slower or faster. The number
is a field: click it and type another one. Each change is in the song at
once, and the box stays where it is; **OK** closes it.

`Attachments` asks for a link and, in a field of its own that can stay empty, for a
name to show instead of the address; the notation, `[Name](link)`, writes itself. `https://` is
added to an address without it (`youtu.be/…`), and of a text that has a link in
it, as apps share it, only the link is taken. The pencil beside a link opens the
same form with what the link has, to change its address or its name. The address is
selected, so that one that is pasted takes its place. **Add another link** in that
form keeps what has been changed and asks for one more, and **Remove link** takes the
link out, as an empty address with **OK** does. What is no link is not written: the
form says so under the field, _This is not a link. A link starts with https://._, and
stays open. For a link of the song that is none it says that as it opens.

`Description` may have several lines, and so has its field: `Enter` starts a new
line there, and **OK** or `Ctrl`/`Cmd`+`Enter` writes them all. Where the
document has the words below the field's name, they stay there; empty lines are
left out.

The name of a strumming pattern is edited the same way, on the pattern's card; a
pattern without one shows "Add a name". The name is the `// …` line above the
pattern, and clearing the field takes that line out.

A click on a step of a pattern sets its strum: down, then up, then none, which a
pattern without any strum says under its steps. Under the steps stands how many
beats the pattern has, with **−** and **+**: **+** adds a beat of rests at the
end, or fills up a last beat that is short; **−** takes the last beat away, down
to one, and offers **Undo** when a strum went with it. The numbers over the steps
begin again in every bar of the song's `Time`, and **Add strumming pattern** adds
one bar of it.

`Structure` shows the song order as chips. A click on one opens its menu: go to
the section, sing it one more or one less time, move it earlier or later, add a
part before or after it, or remove it. What cannot be done with that part is not in
it: one that is sung once has no **One time less**. The menu closes with the choice, so
that the order it lay over is seen, and a message above the order says what became of
it (_Verse 2 is now sung before Chorus_), with **Undo**. The sections in the document go along, in the
same edit, so that the page reads as the song is sung. Where they stand in an order
of their own, or a text stands between them, they stay where they are; the lyric
preview follows the order either way. The lists of parts, here and behind the **+**
between the chips, end with **New verse or other part…**, which adds a section and
puts it at that place. Beside a chip stands how many times it is sung, between
**−** and **+**, which change that directly; **−** on a part sung once removes it.
**Remove from the song order** says beside it what it does: _only here_, for a part
that is sung elsewhere, too, else _its words stay on this page_. So does the message:
_Chorus removed here. It still comes elsewhere_, or _Bridge is no longer in the
finished song. Its words stay on this page_. The card of such a part has a dashed
frame and pale words, and a row that puts it back (see
[Problems on the cards](#problems-on-the-cards)). Two equal parts that meet by a change are sung once or twice as
after [a section that is deleted](#adding-renaming-and-removing-a-section-from-the-preview).
In a read-only embed a chip is a link to its section.

The **×** on an attachment, a strumming pattern or a language takes it out at
once, and the last one takes the field with it; the message that says so has
**Undo**. Of a link it says _Link to rehearsal.mp3 removed_, for the recording itself
stays where it is.

`Score Notation` shows the scores it lists as chips. A click on one goes to that
score's card, its **×** takes it off the list, and **+** offers the song's other
scores.

The value is always written after the `- Field:` prefix the document already
has, so an in-place edit cannot rename a field or split it across lines; a
multi-line value pasted into any field but `Description` is joined onto one
line. In `Description`, a line that would read as a field of its own
(`- Artist: …`) gets a longer dash, and a line of only backticks is left out.

Same availability rule as the section pencils: a read-only
`OpenLyricMarkdownManager` embed shows neither the pencils nor the "Add" prompts,
and neither reaches a printout or an exported image.

### Undo and Redo from the preview

The markdown preview's tool row (top right, beside the settings gear) carries
**Undo** and **Redo**, so a reader who never opens the text panel can take back
a saved verse, a rename, a deletion or a Config change. They walk the
document's own history: on the Monaco editor that is the same undo stack as the
editor toolbar and `Ctrl`/`Cmd`+`Z` in the text panel, so one in-preview
action is one step whichever button undoes it. Each button is disabled when
there is nothing to undo or redo, and both stand down while a section's textarea
holds changed text or a rename picker is open; save or cancel it first. Changed
text in a one-line field is written first and then undone, so **Redo** still has
it. A change that takes something away, adds a part or moves one is also
confirmed by a message with an **Undo** button. It goes after some seconds; one that
asks something, as with **Only once**, stays until you go on.

What a step brought back or changed is scrolled into sight, if it is not there
already, and tinted for a moment. Of a section that went away again, the two
cards it stood between are shown. A folded card stays folded and is tinted as a
whole. Screen readers are told which section it was in.

With focus anywhere in the markdown panel outside a text field, or on nothing at
all, `Ctrl`/`Cmd`+`Z` undoes and `Ctrl`/`Cmd`+`Shift`+`Z` (or `Ctrl`+`Y`)
redoes. Inside a text field those keys keep undoing the typing in that field; in
an open line with nothing typed in it, `Ctrl`/`Cmd`+`Z` goes on with the song.

As long as nobody has opened the text panel there is no Monaco (see
[When Monaco is loaded](#when-monaco-is-loaded)), and the preview keeps the last
hundred steps itself. Monaco takes them over when it comes. On the simple
textarea editor the history these buttons walk holds the in-preview edits only;
typing directly in the textarea afterwards ends it, and the buttons will not
replay an old step over text that has changed since.

The lyric panel has no Undo/Redo of its own, and a read-only
`OpenLyricMarkdownManager` embed shows neither button.

---

## The editor

```js
import { Editor } from 'open-lyric';

const editor = new Editor({
  container: document.getElementById('editor'),
  value: songMarkdown,
  chrome: true, // toolbar + ⋮ tools menu (default)
  selectionState: true, // live "words / chars" readout
  saveShortcut: true, // own Ctrl/Cmd+S and emit `save` (default)
  verticalLines: [80], // guide rules at these columns
  fontSize: 15,
});

await editor.mount();
```

Reading and writing:

```js
editor.value = next;
editor.getValue();
editor.isDirty; // unsaved changes?
editor.markSaved(); // clear the dirty flag after your own save
editor.revertToSaved();
editor.requestSave(); // emit `save` programmatically
```

With `chrome: true` the tools menu's **Reset** asks before it calls
`revertToSaved()`, in a dialog inside the editor panel (**Discard Changes** /
**Keep Editing**), so the question also appears in a sandboxed iframe. It
opens with focus on its title rather than on a button, so on iOS the tap that
answers it is not swallowed. `revertToSaved()` itself never asks.

Commands: `undo()`, `redo()`, `clearText()`, `copyAllText()`, `focus()`,
`setSimpleMode(true)` (fall back to a plain textarea).

### Navigating to a section

```js
editor.getFences();
// [{ id, partName, startLineNumber, … }] — every ol: fence in the document

editor.focusPart('Chorus'); // caret to that section
editor.focusPart('Verse 2', { occurrence: 2 });
editor.focusFence(fenceId);
editor.focusRange(lineNumber, column);
```

The same index is available without an editor, straight from song text:

```js
import { listOpenLyricFences } from 'open-lyric';

const fences = listOpenLyricFences(songMarkdown);
```

### Wiring the preview to the editor

Attaching an editor upgrades a double-click in the preview into a caret jump:

```js
preview.editor = editor;
```

Without one, double-clicks still emit `part-dblclick` for you to handle.

---

## Events

```js
const off = preview.on('change', ({ value }) => { … });
off(); // unsubscribe
```

| Event               | Fires when                           |
| ------------------- | ------------------------------------ |
| `ready`             | `mount()` has completed              |
| `change`            | The value changed                    |
| `save`              | Ctrl/Cmd+S, or `requestSave()`       |
| `theme-change`      | The theme was reassigned             |
| `typography-change` | Font family or size changed          |
| `display-change`    | A preview display toggle changed     |
| `focus` / `blur`    | The surface gained or lost focus     |
| `part-dblclick`     | A preview section was double-clicked |
| `plugin-change`     | A plugin was added or removed        |
| `destroy`           | `destroy()` ran                      |

---

## Theming

Four themes: `'light'`, `'dark'`, `'light-bs'`, `'dark-bs'` (the `-bs` pair are
the Bootstrap-styled variants).

```js
import {
  OPEN_LYRIC_THEMES,
  OPEN_LYRIC_THEME_LABELS,
  isOpenLyricTheme,
} from 'open-lyric';

preview.theme = 'dark';
```

Stamp the stored/system theme onto `<html>` **before** anything renders, so a
page never flashes the wrong one:

```js
import { initializePageTheme } from 'open-lyric';

initializePageTheme(); // first statement of your entry module
```

---

## Plugins

A component takes plugins by id. The song-language support that this package
owns is `EditorOpenLyricPlugin`:

```js
import { Editor, EditorOpenLyricPlugin } from 'open-lyric';

const editor = new Editor();
editor.addPlugin('open-lyric', new EditorOpenLyricPlugin());

editor.hasPlugin('open-lyric');
editor.removePlugin('open-lyric');
```

Leaving it off is exactly how you get a plain Markdown editor with no song
notation.

A bare `Editor` with no dashboard has nothing to fill the plugin registry during
boot, so it must register the notation data itself or Monaco stays plain text:

```js
import { registerPlugin, olEditorOpenLyricPluginData } from 'open-lyric';

registerPlugin('open-lyric', olEditorOpenLyricPluginData);
```

The package owns two plugins for the previews too. `OpenLyricPluginScore` draws
the sheet music as staves. `OpenLyricPluginPlayer` puts a ▶ on the sheet music
and the strumming patterns, and plays a chord when it is clicked.

```js
import {
  OpenLyric,
  OpenLyricPluginPlayer,
  OpenLyricPluginScore,
} from 'open-lyric';

const preview = new OpenLyric({ container, value: song });
preview.addPlugin('score', new OpenLyricPluginScore());
preview.addPlugin('player', new OpenLyricPluginPlayer());
```

[`how-to_open-lyric-score.md`](./how-to_open-lyric-score.md) and
[`how-to_open-lyric-player.md`](./how-to_open-lyric-player.md) describe them.

The editor has one of its own, too: `EditorPluginTranscript` turns recorded or
uploaded audio into text at the caret
([`how-to_open-lyric-transcript.md`](./how-to_open-lyric-transcript.md)).

`addPlugin(id, plugin)` is the same door any other plugin package goes through;
whatever a host composes is its own choice, and this package requires none.

### What a language plugin changes in a preview

A plugin's `contributes.language` is applied **per document**: a preview reads
the song's `ol:Config` `Locales` field, and the contribution takes effect only
while that field names a locale the plugin claims (`language.locales`, which
defaults to the plugin's id). A song that declares no matching locale renders
exactly as it would with nothing attached. Matching ignores case and works on
subtag boundaries, so `- Locales: fr` matches a plugin keyed `fr-FR`.

| `language` key    | Effect on `OpenLyric` and `OpenLyricMarkdownManager`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fontFamily`      | The stack the song renders in (`preview.resolvedFontFamily`). A host's own `preview.fontFamily` outranks it.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `fontFaces`       | Faces added to the settings popup's font picker. Not per document — listed whenever the plugin is attached.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `fontNames`       | `{ 'page-name': 'Real Name' }`: the name a face the plugin loads under a name of the page's own really goes by. An exported deck names the real one, since no computer has a font called `editor-…`. Applied whenever the plugin is attached.                                                                                                                                                                                                                                                                                                       |
| `labels`          | Translations for the fixed labels the preview prints around the song, keyed by the English label (`preview.resolvedLabels` is the result).                                                                                                                                                                                                                                                                                                                                                                                                          |
| `syllablePattern` | A `RegExp` that matches one syllable after another in a word of the language, and nothing in any other word. For **♪ Add chords**, and **Part into words** in the [score editor](./how-to_open-lyric-score.md) (`preview.syllablePatterns` lists them). Not per document — in use whenever the plugin is attached.                                                                                                                                                                                                                                  |
| `search`          | `{ sameLetters?, words? }` (`OpenLyricSearchContributionSpec`), for searching the palettes of the [score editor](./how-to_open-lyric-score.md) in the language. `sameLetters` maps letters that are typed for others that look the same to those they count as, so that both spellings find the same; `words` maps words people search by to what that is in English, such as `{ accord: 'chord' }`. `preview.searchLanguage` is what all attached plugins bring, the first one winning. Not per document — in use whenever the plugin is attached. |

`syllablePattern` is for languages that a tap should not take word by word: those
written without spaces between the words, or with chords on the syllables inside
long ones. A tap then marks the syllable under the finger, and the chords one
verse takes from another are counted by it:

```js
language: {
  // ka·pu·na: consonants and the vowels after them.
  syllablePattern: /[hklmnpwʻ]*[aeiouāēīōū]+/giu,
}
```

The word tells its language, not the song's `Locales`, so a pattern of Latin
letters takes every word in them. Without a pattern a tap marks a whole word, and
syllables are counted by the groups of vowels in Latin letters, letter by letter
in Chinese, Japanese and Korean, and word by word in any other script.

`labels` is one table for all of a preview's fixed text, keyed by the English
the preview prints:

```js
preview.addPlugin('fr-FR', {
  id: 'fr-FR',
  apiVersion: 1,
  surfaces: ['lyric'],
  contributes: {
    language: {
      labels: {
        Attachments: 'Pièces jointes',
        Key: 'Tonalité',
        'Preview settings': 'Réglages',
        'Verse {0}': 'Couplet {0}',
        'Edit {0}': 'Modifier {0}',
      },
    },
  },
});
```

What it reaches:

- **The song header**, in both previews: the `ol:Config` field names (`Title`,
  `Subtitle`, `Description`, `Artist`, `Lyricist`, `Composer`, `Translator`,
  `Copyright`, `Publisher`, `CCLI`, `Locales`, `Key`, `Capo`, `Tempo`, `Time`,
  `Duration`, `Theme`, `Structure`, `Score Notation`, `Genre`, `Style`,
  `Keywords`, `Scripture`, `Year`, `Melody`, `Album`, `Songbook`, `Version`,
  `Attachments`, `Strumming Patterns`) and
  `Untitled Song`. These
  are rendered translated, so `getValue({ type: 'html' | 'png-image' })`
  carries them too.
- **Everything else a standalone preview builds**: the settings popup, the
  actions menu, export progress, the Markdown preview's editing controls,
  section titles and structure steps (`Verse 1`, `Chorus`), and every `title`,
  `aria-label`, `placeholder` and `label` (a select's group headings). This part is applied to the mounted DOM, and
  kept applied as the preview rewrites its text. It also covers the fields
  other plugins add to the settings popup.

Rules of the table:

- A key matches a whole piece of text exactly. A trailing colon is carried
  over, so `Verse` also translates `Verse:`, and so is the step counter the
  progress line writes after a label: `Building Docx` also translates
  `Building Docx (2/6)` and a status shown as the last step, such as
  `Sent to print (6/6)`. The keys behind the name of a button are carried over
  the same way: `Undo` also translates `Undo (Ctrl+Z)`.
- A key with `{0}` … `{9}` placeholders is a pattern for a caption built around
  a name: `'Edit {0}'` translates `Edit Title`, and what a placeholder captured
  is translated in turn (`Edit Verse 1 text` → the `Edit {0} text` and
  `Verse {0}` entries together). The longest matching pattern wins.
- A string with no entry (or a blank one) stays in English, and with several
  matching plugins the first attached one to translate a label wins.
- Only the preview's own text is looked at — controls, the popup and menus,
  section titles, structure steps. Lyrics, field values, chords and
  attachments are never translated. Put `data-ol-no-translate` on an element
  to keep its subtree as written, or `data-ol-translate` to opt one in.
- A preview mounted with `adoptContainer` is translated inside its panel and in
  what opens from it: the menus, the score editor, its messages. On a page with
  an `OpenLyricDashboard`, the page around the previews follows the Markdown
  preview's label language too: the tools over both panels, the top bar, the
  status line, and the share, examples and password dialogs. The text panel and
  what opens from it stay in English, as the notation is.
- The chord popup reads in the label language of the preview it was opened from.
- The languages in `Locales` go by name, on the card and in the list to add one.
  A table can name them, under their English: `'French (France)': 'បារាំង (បារាំង)'`.
  One it leaves out goes by its own name (`français (France)`), which comes from the
  browser.
- Not translated: the plain-text form (`getValue({ type: 'text' })`).
- A song without `Locales` has English labels, with one exception: when it is
  written in the letters of a language that the browser puts before English
  (`navigator.languages`) and that an attached plugin claims, it has the labels
  of that one. So a reader whose phone is in Khmer keeps a Khmer page when a
  Khmer song that does not name its language is opened. Its font does not change.
- A blank document has no `Locales` to go by. Its labels are in the first
  language of the browser (`navigator.languages`) that an attached plugin
  claims, unless English comes before it, and **Type the words** writes that
  locale into the song. Else they stay in the language of the song that was shown
  before, so that closing one does not turn the page around. A song that is
  started in English gets its `Locales`
  from the title, when that is in the script of an attached language.
- `preview.labelLocale` overrides the per-document rule for the labels only
  (the font stays document-driven). `'auto'` is the default; a locale tag such
  as `'fr-FR'` prints every song's labels in that plugin's language whatever
  its `Locales` say; `'en'`, or a tag no attached plugin claims, prints
  English. Assigning it re-renders a mounted preview.
- `preview.resolvedLabelLocale` is the locale the labels are in, and
  `preview.resolveLabelLocale(markdown)` that for another document: `'en'` where
  they are English.
- `preview.findTextLanguage(text)` says which attached language a text is
  written in: `{ locale, labels }` of the first plugin whose labels share
  letters with it, or `null`. Latin letters do not count, since they do not tell
  one language from another.

### Adding to a preview's settings popup and page

A plugin attached to `OpenLyric` or `OpenLyricMarkdownManager` can add fields
to the preview's settings popup (the gear) through `contributes.settings`:

```js
const plugin = {
  id: 'my-plugin',
  surfaces: ['lyric', 'markdown'],
  contributes: {
    settings: [
      {
        // `mount` is an empty `.topbar-settings__field` placed above Reset.
        render(mount, host) {
          mount.innerHTML = '<label class="topbar-settings__label">…</label>';
          return () => {}; // optional teardown
        },
        reset() {}, // optional; run by the popup's Reset
      },
    ],
  },
};
```

The fields follow the composition: they appear when the plugin is added and
go when it is removed, before or after `mount()`. They sit above the popup's
Reset. An adopt-mode `OpenLyric` puts them in its host's popup, above the
host's own `.topbar-settings__actions` row, or after the typography fields
when the popup has no such row; `resetPreviewSetting()` resets them. A
preview with no such plugin shows exactly the built-in popup.

The chord popup (the chord diagram a chord shows on hover or click) takes
controls too. Each time it opens it dispatches `OPEN_LYRIC_CHORD_POPUP_EVENT`
(`'open-lyric:chord-popup'`), bubbling, on the chord or `{p:#n}` pattern
reference that opened it:

```js
import { OPEN_LYRIC_CHORD_POPUP_EVENT } from 'open-lyric';

previewRoot.addEventListener(OPEN_LYRIC_CHORD_POPUP_EVENT, (event) => {
  const { kind, text, actions, panel } = event.detail; // kind: 'chord' | 'pattern'
  actions.append(myButton); // a row in the popup's header
});
```

`text` is the chord symbol or the pattern's notation. `actions` is emptied
each time the popup opens or closes, and stays hidden while empty, so the
popup looks as before on a preview nothing listens on. Listen on the preview's
own root to add controls only for that preview's chords.

`panel` is a slot below the header, likewise emptied and hidden each time the
popup opens or closes. To show content there, append it and set
`panel.hidden = false` — during the event or later, say from a button in
`actions`. While the panel shows, it takes the place of the popup's own guitar
diagram and chord variants, and the popup stays placed on its chord as its
size changes.

A plugin that puts its own elements into the rendered song (from
`onAfterRender` or `onAfterPatch`) should mark each one with the
`data-ol-plugin-ui` attribute. The menu's **Print** copies the preview on the
page and leaves marked elements out, as do the dashboard panels' print exports
and the Markdown panel's image export. **Download as Image**, `getValue()` and
`getElementMap()` render fresh markup, so plugin elements never reach them.

On `OpenLyric`, each strumming-pattern card carries what it is played in:
`data-pattern-source`, `data-pattern-index`, `data-pattern-label`,
`data-pattern-preview-time`, and, when the song has them,
`data-pattern-preview-key` (the key the song is shown in, a transposition
included) and `data-pattern-preview-tempo`. The Markdown preview's `Config`
card puts the same attributes on its pattern cards, with the `Key` as written.
`OpenLyricPluginPlayer` reads them to play the patterns.

`OpenLyric` draws each pattern card folded: a `<details>` card (marked
`data-pattern-collapsible`) whose header — the `#n` index and the label — is
the `<summary>`, so only the title row shows until the reader opens it. An
opened card stays open through re-renders (remembered by pattern index for the
page, so it stays open while the pattern is edited). A control a plugin puts
in the header should cancel its click's default action, or the press also
opens or closes the card. Every picture of the song — **Print**, **Download as
Image**, `getValue()`, `getElementMap()` — shows every card unfolded, as a
plain `<section>` card with a `<div>` header. The Markdown preview's `Config`
cards do not fold. Scores fold the same way on `OpenLyric` (marked
`data-score-collapsible`, remembered by part name), and those pictures show them
open too.

### When one card is drawn anew

In a dashboard, a change to one line redraws only the card or section it stands
in, and `onBeforeRender` and `onAfterRender` do not run. A plugin's `renderers`
are applied to the new card. What the plugin adds to the song itself, it adds
again in `onAfterPatch`:

```js
onAfterPatch(host, { root, element }) {
  addButtons(element); // the card that was drawn anew, in its place in `root`
}
```

Finish before the hook returns. The page is measured next, to keep what the
reader is pressing where it is, and anything added later moves it.

### Drawing part of the song

`onAfterRender` covers the preview on the page. A plugin that draws something in
the song's own place, such as the staves of a score, also has to draw it in what
is exported. `onExportRender` is for that:

```js
const staves = {
  id: 'staves',
  apiVersion: 1,
  surfaces: ['lyric', 'markdown'],
  onAfterRender(host, { root }) {
    drawStaves(root); // every render of the preview on the page
  },
  async onExportRender(host, { root }) {
    await drawStaves(root); // what an export is about to be made of
  },
};
```

`root` is an off-screen copy of the song, laid out at the size it is exported
at. The export waits for the promise. If the hook throws, the error goes to the
console and the export goes on with what is there. It is called for:

- **Download as Image**, the slide pictures of a deck, and the `'html'` and
  `'png-image'` forms of `getValue()` and `getElementMap()`.
- **Print** and **Download as Docx**, when the song has sheet music. For Docx,
  `root` holds the scores alone.

Each score is an element with these attributes, around its notation as text
(`.ol-score__source`):

| Attribute                  | Value                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| `data-ol-score-tune`       | The tune to draw: complete ABC notation in the key shown, the `Config`'s time and tempo in it. |
| `data-ol-score-start-line` | The 1-based source line its body starts at.                                                    |
| `data-ol-score-origins`    | JSON: for each line of the tune, where in the body it comes from.                              |

---

## The dashboard shell

`OpenLyricDashboard` composes the editor and both previews into the full
three-panel application, and owns draft persistence.

```js
import {
  Editor,
  EditorPreferencesStore,
  OpenLyric,
  OpenLyricDashboard,
  OpenLyricMarkdownManager,
  initializePageTheme,
  preparePageEnvironment,
} from 'open-lyric';

initializePageTheme();

// Each surface installs its own panel styles and markup first.
OpenLyricDashboard.installShellStyle();
Editor.installShellStyle();
OpenLyric.installShellStyle();
OpenLyricMarkdownManager.installShellStyle();

OpenLyricDashboard.installShellMarkup();
Editor.installShellMarkup();
OpenLyric.installShellMarkup();
OpenLyricMarkdownManager.installShellMarkup();

// Clipboard / mobile-viewport / debug-console shims.
preparePageEnvironment();

const store = new EditorPreferencesStore();
const dashboard = new OpenLyricDashboard({
  container: document.querySelector('[data-ol-ref="app"]'),
  isWeb: true,
});

dashboard.openLyric = new OpenLyric();
dashboard.openLyricMarkdownManager = new OpenLyricMarkdownManager();
dashboard.editor = new Editor({ selectionState: true });

dashboard.loadValue = async () => store.loadDraft();
dashboard.onValueChange = async (value, { fileName, ...rest }) => {
  store.saveDraft(value, fileName, rest);
};
dashboard.saveValue = async (value, { fileName, sharedDocumentDate }) => {
  store.saveDraft(value, fileName, { sharedDocumentDate, unsaved: false });
};

await dashboard.mount();
```

`onValueChange` is the draft path: it runs on every edit and on every load.
`unsaved` among what it is given says whether the text is in no file. Return it
from `loadValue` (`{ content, fileName, sharedDocumentDate, unsaved }`), and after
a reload the page still says **Kept automatically** and offers **Save**. A click on
that note says what it means: the changes are in this browser, and in no file.
Without it, a text that `loadValue` returns counts as saved.
`saveValue` is the save command — Ctrl/Cmd+S and the Save buttons — and
replaces the built-in `.md` download, after which a notice says under which name the
file was saved, that it is with the downloads (not in Electron, which asks for a
place), and that **Open File** opens it. With `saveValue` set, the page does not speak of files or of this
browser, for only the host knows where a song goes: the note reads **Not saved yet**,
the Save button has no _as a file_ under it, and nothing is said after **Done**. The document reads as saved as soon as
the command is issued. If the promise `saveValue` returns rejects (or the hook
throws), the save is undone on screen: a document that had unsaved changes is
unsaved again, Reset goes back to the last text that was saved, and the status
line reads `Save failed — changes not saved`. Only the latest save counts: an
older save that fails after a newer one was issued changes nothing. A rejected
`onValueChange` is logged to the console and nothing else.

Panel visibility and document actions:

```js
dashboard.isEditorOpened = true;
dashboard.isMarkdownPreviewOpened = false;
dashboard.isLyricPreviewOpened = true;

dashboard.value; // current document text
dashboard.save();
dashboard.reset({ confirmFirst: true });
```

`reset()` discards the unsaved changes without asking; `{ confirmFirst: true }`
asks first, as the Reset button does, _Reset all changes?_, and the message or
notice that follows has **Undo**. That question, and the file name
**Download** asks for, are dialogs inside the dashboard rather than the
browser's `confirm()` / `prompt()`, so they still appear in an iframe sandboxed
without `allow-modals`. Only a browser that cannot show a `<dialog>` gets the
native ones, and with no `prompt()` either Download keeps the current name.

`getActiveOpenLyricDashboard()` finds a running dashboard from anywhere on the
page.

### From reading to editing

With both previews on the page, the top bar has one button for readers who do
not know the panels: **Edit song** opens the Markdown preview, which the song is
edited on, and **Done** goes back to the song. Both keep the reader's place in
the song, and **Done** brings what was changed next to that place into sight, above
the notice that may lie over the foot of the page. Where there is room for one view only (up to 992px), the button swaps
them, otherwise the Markdown preview opens beside the song. The `Config` card is
folded as the preview opens, and so it is on a phone when the page starts there or
another song is opened: the words come first. The button is hidden
while the text panel is open, and where the text cannot be written. The first
**Done** of a visit that leaves changes in no file says that they are kept on this
device, and what **Save** is for. That notice, like every one without a button of
its own, goes away with its **×**, with a flick of the finger, or as soon as the
reader goes on with something else.

A chord of the song, and its key, lead there too: the diagram that a click on them
shows has a **Change** button. In the fold under the title the links have **Change or
remove** and **Add a link**. The line that opens the fold names what is in it, the links
too: _Genre · Attachments (2) rehearsal.mp3, Chart_.
When a detail that the lyric preview keeps in that
fold has changed, such as who wrote the song, the fold is open after **Done**.

### When Monaco is loaded

Monaco, the font of the text panel and what plugins add to that panel are loaded
when the panel is first shown: during `mount()` where it is open from the start,
otherwise when somebody opens it. The previews, all editing in the Markdown
preview, Undo, saving and the exports work without them, so a phone is spared
about two megabytes. Until then a page's `loadMonacoResources` is not called,
`editor.monacoEditor` is `null`, and `editor.focusRange()` has no caret to move;
`dashboard.isEditorOpened = true` brings it. When Monaco cannot be loaded, the
status line says so, the previews go on, and opening the panel again tries again.

### Opening a file or a link

**Open File** in the page's menu, and a file dropped on the page, open a song
(`.md`) or a text (`.txt`) as it is. A mistake in it is no reason to ask: its card
says what to change. A file that is no text is refused in a notice, and the song
that is open stays. Where there is **New Song**, lyrics in a `.txt` file become a
song, as pasted ones do, called like the file when they have no title of their own;
one **Undo** has the text back.

A share link has the song in it (`?md-text=…&md-date=…`). It is written without
quotation marks, since the app that shows the message may end the link there;
links with them, from before, still open. A song from a link does not take the
place of one that no file has: that one is kept, and a notice says so, with **Open
my song**. A link that cannot be read, most often because a part of it is missing,
says that, and the page opens on an example.

### A new song

**New Song** stands beside the song while it is read, and first in the page's menu.
It closes the song that is open and shows an empty page, ready to edit (see
[Starting a song from a blank preview](#starting-a-song-from-a-blank-preview)).
A message says which song was closed, that it is kept on this device (see
[Persistence](#persistence)) or, when a file has it, that **Undo** brings it back. An
example nobody has changed goes without a word. Undo and Redo go over a song
that was opened or closed like over any other change, and give each song its own
file name back. The text that is replaced is kept when no file has it (see
[Persistence](#persistence)).

**Save**, **Download** and the exports are named after the document's file. A song
whose file nobody has named goes by its title: a new one, one from a link or a
`.txt` file, and one that was typed over an example.

When `loadValue` has no text, the page opens on an example: the first registered
one in a language that the browser lists before English, else
`EXTENDED_WORSHIP_BUILD_EXAMPLE`. A notice says that it is an example, and leads
to **New Song**.

A page with `data-editor-shell="editor-only"` has none of this: it is for plain
text, not for songs.

---

## Persistence

`EditorPreferencesStore` wraps all browser-storage state — theme, panel
visibility, drafts, spellcheck preferences:

```js
import { EditorPreferencesStore } from 'open-lyric';

const store = new EditorPreferencesStore();
store.saveDraft(value, fileName, { sharedDocumentDate, unsaved }); // both optional
store.loadDraft();
```

Drafts are kept twice: for the tab (`sessionStorage`, which a reload keeps)
and for every tab of the page's origin (`localStorage`, which a new tab
starts from). `loadDraft()` returns the tab's own draft whenever it has one,
however recently another tab wrote; a tab with none takes the shared draft
and carries on with it.

A tab never writes over a draft another tab wrote with other text: that one
is kept, up to five (one per tab, newest first). With one too many, a song that
came from a link goes first, since the link still has it, then the oldest; so do
the oldest when storage is full. Copies of a tab's own draft leave the list once
that tab writes again.

```js
store.loadKeptDrafts(); // [{ content, fileName, sharedDocumentDate, unsaved, updatedAt, tabId, keptAt }]
store.removeKeptDraft(keptAt);
store.keepDraft({ content, fileName }); // add one yourself
store.keepOwnDraft(nextContent); // the draft that is stored now, unless a file has it
```

On the app pages, a reload that kept another tab's draft says so in a notice
("The song “…” from another tab is kept."), whose **Show kept drafts** opens
Reset Draft. That dialog lists the kept drafts
first, under _Kept drafts_, by song title (else file name) and when each was
kept; so does the card of an empty page. Opening one takes it off the list.

Whatever replaces the text of the page (another file, an example, **New Song**,
a song from a link, a kept draft) puts it on the list, unless it was saved to a
file, or is an example as it was loaded. A draft that a reload restored has nothing
to go back to and does not ask on leaving, but it is still unsaved, if its record
says so (`unsaved`) or, being older, says nothing. **Undo** brings the text back
and takes it off the list. Only **Reset** keeps nothing: it is asked for to throw
the changes away. A page whose `loadValue` / `onValueChange` store the text
somewhere else than in `EditorPreferencesStore` keeps no list.

Constructed with one storage for both (`new EditorPreferencesStore(s, s, s)`),
the store keeps a single draft and no list.

The place in the song is kept for the tab, too. A phone drops a page that is in
the background when it needs the memory, and loads it anew on return: both
previews then show the line that stood first, at the same height, as long as the
song has that line. It stays there while sheet music is drawn above it, until the
reader scrolls, taps or types. A phone that is turned keeps the line in the same
way; where a field, a list or the chords are open, what they belong to comes into
sight instead, and lists stay open.

The previews keep what they remember (the settings popup, the export
dialogs' choices and sections, saved presets, a plugin's own picks such as
the strum player's instrument) in the page's `localStorage`. A host whose
page does not keep it — a webview that gets a fresh one each time — can hand
them a storage of its own, before they mount:

```js
import { setOpenLyricPreferenceStorage } from 'open-lyric';

setOpenLyricPreferenceStorage({
  getItem: (key) => saved.get(key) ?? null,
  setItem: (key, value) => {
    saved.set(key, value);
    persist(key, value);
  },
  removeItem: (key) => {
    saved.delete(key);
    persist(key, null);
  },
});
```

Changes made in the score editor and not applied are kept there too, and offered
again ([Sheet music](how-to_open-lyric-score.md)).

It works as `localStorage` does: string values, read and written at once
(keep a copy in memory and save it in the background), and a method may throw
when the storage is full or refuses. One storage serves the whole page, the
first-party plugins included. `setOpenLyricPreferenceStorage(null)` goes back
to `localStorage`, and `getOpenLyricPreferenceStorage()` returns the one in
use (`undefined` where there is none). What a preview has already read stays
as read, so set it first. `EditorPreferencesStore` (the editor's own state)
stays in `localStorage`.

---

## Package surface

| Import                | Contents                                                                                                                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open-lyric`          | The four components, base classes, types, `EditorOpenLyricPlugin`, sheet music (`OpenLyricPluginScore`), the player (`OpenLyricPlayer`, `OpenLyricPlayerPlayground`, `OpenLyricPluginPlayer`), transcription (`EditorPluginTranscript`), examples, `version`. |
| `open-lyric/internal` | **Not public.** Shared internals for the first-party plugin packages. Do not depend on it.                                                                                                                                                                    |

```js
import { version } from 'open-lyric';
```

`version` is this package's own version, taken from its manifest at build time,
so it always matches the release you installed.

Ships **ESM and CommonJS** with per-condition declarations: `dist/index.js` +
`dist/index.d.ts` under `import`, `dist/index.cjs` + `dist/index.d.cts` under
`require`.
