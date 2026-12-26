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
  would come out too small for the space there is gets broken into more lines,
  behind bars that all of its voices have. What is written as the next line
  begins a new one all the same.
- **The key, time and tempo of the song** where the score names none, and the
  key the preview is transposed to. Chord symbols follow **Simply** and
  **Hide Keys**.
- **The page's own look.** Staves and words take the text colour, the font and
  the font size of the preview, so they follow its theme and its settings popup.
  Chord symbols take the colour of the chords over the lyrics. A voice with a
  colour of its own is drawn in it, with a quarter of the text colour mixed in,
  so that it can be read on a dark page as well.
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

## The score editor

Attached to an `OpenLyricMarkdownManager`, the plugin also offers an editor for
the scores of the song. Notes are written on the staves, with the mouse and the
keys, and nobody has to read the notation.

### Where it opens

Every `Score` card of the Markdown preview gets a second button, left of its
pencil: **Edit Score 1 as sheet music**. It shows where both of these hold:

- the preview has a document to write to — the surfaces where the pencil shows,
  such as an `OpenLyricDashboard`;
- this plugin is attached to a Markdown preview of the page.

The lyric preview, a read-only embed, a printout and an exported image have no
such button. Without the plugin the cards keep their pencil only.

The button opens a popup over the preview's panel. The editor's code is loaded
the first time one opens.

### What it writes

The popup works on a copy of the score.

- **Apply** (`Ctrl`/`Cmd`+`Enter`) writes the copy over the body of the
  `ol:Score` fence, as one undo step of the document, and closes.
- `Ctrl`/`Cmd`+`S` writes it as well and leaves the popup open, to go on. In an
  `OpenLyricDashboard` the document is saved then.
- **Cancel**, `Escape` and closing ask first when changes would be lost. What was
  typed in a box and is not written yet is one of them.
- Changes that are not applied are not in the song. In an `OpenLyricDashboard`,
  reloading or closing the page is held back while the popup has such changes,
  the way it is for unsaved text, and the popup's status line says why.
- **Where the page goes all the same** — a phone drops a page it needs the
  memory of, and a browser may crash — they are kept in the browser, with every
  edit. When the song is shown again, the button of the score has a dot on it and
  a message says **Score 1 has changes that were not applied**, with **Open**. The
  popup opens on them, and **Undo** takes them away. They are kept for a score of
  that name with the same notes, for five scores at most, until they are applied
  or discarded. A host that hands the previews a storage of its own
  (`setOpenLyricPreferenceStorage`) has them there. A preview without a storage
  keeps none.
- Text an edit does not touch stays as it was written: comments, spacing,
  settings. A remark behind a `%%` line stays, on a line of its own, when a
  button takes the line away.
- Key, time and tempo set in the popup are written in the score (`K:`, `M:`,
  `Q:`). `Config` is not changed. A score that names none takes the song's, as
  on the page.
- The document may change while the popup is open. Apply finds its score again
  by its name, and among several of one name by its music. If the score was
  edited as text meanwhile, it asks before it replaces it. If the score is gone,
  it says so and shows the notation to copy.
- A score with no music opens on one bar of rests.

### The popup

| Part        | What is there                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title bar   | The name of the score, **Undo** and **Redo**, the transport, **Cancel** and **Apply**.                                                                                                                                                                                                                                                                                                                                           |
| Toolbar     | What is being done (**Select**, **Write notes**, **Lyrics**); the note values from a breve to a 64th, one dot or two, rest, grace note; five accidentals; tie, slur, beam, tuplet; up or down by an octave, by a line or a space, or by a semitone; new pitches for the notes there are; the voice, the part of the bar and the verse that are written in; select up to a note, chord symbol, turn into rests, copy, cut, paste. |
| Palettes    | A search, and under it title and names, lyrics, clefs, key signatures, time signatures, tempo, accidentals, selected notes, dynamics, articulations and ornaments, note heads and grace notes, text and chord symbols, under the music, repeats and jumps, bar lines, bars and layout, voices, look of the score, fonts.                                                                                                         |
| Paper       | The score, drawn as the preview draws it: untransposed, with every chord symbol.                                                                                                                                                                                                                                                                                                                                                 |
| Piano       | The 88 keys of a piano, A0 to C8, in a strip under the paper, shown with **Piano**. It scrolls to the selected notes.                                                                                                                                                                                                                                                                                                            |
| Status line | Where the selection is (`Bar 3, beat 2`, `Bars 1 to 4`), what it is and how much of it there is, what the editor has to say, and the switches: the problem count, **Palettes**, **Piano**, **MIDI**, **Source**, **Shortcuts**, and the zoom (60% to 200%).                                                                                                                                                                      |

- **Search the palettes** finds a button, a box, a list or one of its options by
  its name, in the language the popup is shown in and in English, and by what
  else it is called: `hairpin`, `volta`, `metre`, `quaver`, `rit`, `Em`. A
  hyphen counts as a blank, and dots do not count. What stands in the toolbar,
  in the title bar or under the paper is found too, under **In the toolbar**,
  each with its key, and works from there. What fits best stands first, and
  `Enter` goes to it. Where nothing is called so, **Text above** writes any
  words over a note.
- **Boxes of the palettes.** What is typed in one is written with `Enter` or
  **Set**, when the box is left, and before **Apply**. `Escape` puts back what
  was there. A box that is emptied takes the thing away. If the score does not
  take what some of them say, **Apply** opens the first of these and says why.
  Numbers may be typed in the digits of any script (`៣/៤`, `３／４`); they are
  written with 0 to 9.
- **Source** shows the notation Apply will write, with the selection marked. It
  can be edited there as well: the paper follows as the typing rests, and the
  note the caret is put at, with a key or the pointer, is selected on the staff.
  Going through the box with `Tab` selects nothing.
- The problem count lists what the notation checker says of the score, such as a
  bar that is too long. Each row begins with its bar, and with its voice where
  there are several; a line of words without notes says **Lyrics** and its
  verse, and a line above the music that is wrong is shown itself. A press on a
  row goes to its place. Where there is a way to put a problem right, **Fix**
  beside it does so, as one undo step. In a bar that is too short it writes the
  rests that are lacking, in the voice the problem is of, and in one that is as
  long as several bars it writes their bar lines. A bar that is too long by a
  part of a bar has none. Signs and characters that say nothing, such as
  `!name!` with a name nobody knows, are taken out of the whole score at once.
  What may have been meant as something, such as a stray letter, goes only with
  those that have the same problem. There is no **Fix** where music would be
  lost with the sign.
- **Shortcuts** lists what the mouse and the keys do; on a touch screen it
  begins with what fingers do. Nearly every key has a button that does the same,
  and the button says its key when the pointer rests on it. Those of `Q` and `W`
  come with the search only: **Half as long**, **Twice as long**.
- The score is drawn larger or smaller with `Ctrl`/`Cmd`+`+`, `-` and `0`, with
  the wheel while `Ctrl` is held, and with two fingers.
- `Escape` leaves one thing at a time: what is being dragged (nothing is changed
  then), a box, what lies over the paper, a way of writing, the selection, what
  is open under the paper, and then the popup. On a button it goes back to the
  staves first, with what is selected there.
- On a window narrower than 46rem, or lower than 34rem, the palettes are a
  drawer that shuts after use, and the toolbar is one row that scrolls sideways.
  The row begins with what is asked for most in what is being done, and the
  button that clears stays in sight at the end of it. `Tab` goes through it in
  the order it is seen.
- **On a phone or a tablet** the messages speak of what a finger can press, not
  of keys: they go by what was used last, a finger or a mouse. The selected note
  stays in sight when the window is turned or gets lower, and so does the box
  that is typed in when a keyboard comes over the page. Text on the music that a
  phone would correct (a chord symbol, a time) is left as it is typed. In a box
  of several lines, `Enter` begins the next one.
- **Without a pointer.** `Ctrl`/`Cmd`+`F` goes to the search of the palettes,
  and opens them. `Enter` goes from there to what fits best, and `Enter` once
  more presses it. `F6` goes round the parts of the popup, the title bar, the
  toolbar, the palettes, the staves and the foot, to where one was last in each;
  `Shift`+`F6` goes back. A list that has the focus (**Shortcuts**, the
  problems) is scrolled by the arrows, `Page Up`, `Page Down`, `Home` and `End`.
- **With a screen reader** the staves are announced as _Sheet music, score_, and
  letters and arrows go to them. While something is selected, what the status
  line shows is read out. While notes are written, it is the note just written,
  how long it is and where (`C5, Quarter note, Bar 1, beat 1`), and then what a
  sign or an accidental has made of it, a value that is chosen, and which note
  of a tuplet comes next. A problem that an edit adds is read out with its bar.
  A button is called by the words on it, and what it does is its description.

### Selecting

- A press selects a note, a rest, a bar line, one note of a chord, or one grace
  note. Where several things lie in one place the nearest note head comes first,
  and of two alike the one of the voice in the toolbar; pressed again, the next
  one is selected. `←` and `→` go from note to note, with `Ctrl`/`Cmd` from bar
  to bar. `Home` and `End` go to the ends of the line, with `Ctrl`/`Cmd` to
  those of the score. After `Escape`, with nothing selected, all of these go on
  from the note that was selected last. `Alt`+`↑`/`↓` selects one note of a
  chord, then the next, and past the last one the note at the same time in the
  part or the voice above or below.
- **Several notes.** A press with `Shift`, or `Shift`+`←`/`→`, selects up to
  there, by notes or, with `Ctrl`/`Cmd`, by bars. A press with `Ctrl`/`Cmd`
  takes one more note in, or out. On a head of a chord that is this note alone,
  on the stem the whole chord. A box drawn with the mouse from an empty place
  selects the notes in it, and a press into an empty place of a bar selects the
  bar, as **Select the bar** does. Without a keyboard, the button **Select up to
  the note you press next** selects with two presses.
- **Single notes of several chords.** With those selected, `Delete`, the arrows,
  accidentals, the other name of a note, intervals, another part, note heads,
  fingers, ties, cut and copy are for these notes alone, and a letter changes
  the highest of them in each chord. Note values, dots, other signs, colour,
  slurs, tuplets and beams are for their whole chords.
- **Several voices.** `Shift` with a press on another staff selects from the one
  note to the other in both voices and in those between them, as does
  `Shift`+`↑`/`↓` with the voice above or below. `Ctrl`/`Cmd`+`A` selects the
  voice, and pressed again every voice; the palette **Selected notes** has a
  button for each. What is done then is done in each voice: a slur, a hairpin or
  a tuplet goes over the notes of each by itself.
- **Words, signs and lines.** Everything on the paper can be pressed: a word, a
  chord symbol, a title or another text, a dynamic, a slur, a tie, a hairpin, an
  accidental, the number of a tuplet, the bracket of an ending, a clef, a key, a
  time, a tempo or a label. It is selected by itself: `Delete` takes it away and
  leaves the note. A text or a sign at a note is copied by itself, too.
  `Alt`+`←`/`→` goes from one of them to the next. The palette it belongs to
  opens, and the status line names it as the buttons do: `Clef: Bass clef`,
  `Key: G major`. Of a slur, a hairpin, a glissando and an ending it says where
  it ends as well: `Up to bar 3, beat 2`. Another sign of its palette takes the
  place of a sign that is selected by itself; with the note selected it is added
  to it.
- **The ends of a slur, a hairpin, a glissando or an ending.** With one of them
  selected, `Shift`+`←`/`→` moves its end by a note, that of an ending by a bar,
  and with `Alt` as well its beginning. Two buttons under the paper, **Make it
  shorter** and **Make it longer**, move its end too. It stays selected, and
  always keeps one note besides the one it begins at, an ending one bar. An
  ending goes on over plain bar lines only.
- **A double press opens a text where it stands**, as `Enter` does on one that
  is selected: a word, a chord symbol, a title, a text at a note, a tempo, a
  label, the number of an ending. What has no text is opened in its palette.
- What a staff begins with cannot be taken away, but another clef, key or time
  can be chosen for it.
- The toolbar and the palettes show how things stand: the key, time, clef and
  bar line in force are pressed, the boxes hold what is written at the
  selection, and a sign is pressed when every selected note has it, a dynamic
  when the first of them has. Pressing it again takes it away.
- What is done to several notes is done to each of them, as one undo step, and
  they stay selected. A dynamic is written once, at the first selected note of
  each voice, and holds from there; `sfz` goes to each note.
- What is selected lies on a pale ground, so that it can be told without its
  colour. In a contrast theme of the system it has an outline.
- With several bars selected, what begins something (a key, a time, a clef, a
  repeat, an ending) goes to the first, and what ends something (a bar line,
  the end of a repeat) to the last.
- **What the page leaves out is shown pale**, so that it can be selected and
  written on: a rest that is hidden (`x`), and a staff that is not drawn while
  it only rests. A hidden rest that only carries a chord symbol or a sign to a
  beat is seen while it is selected. One that nothing stands in front of is
  shown in the middle of its bar.

### Writing notes

- **Write notes** (`N`) begins at the first selected note, or with nothing
  selected where something was selected last. A letter `A`–`G`, a key of the
  piano strip or of a MIDI keyboard writes a note of the toolbar's value where
  the next note goes, and moves on. A letter takes the octave nearest to the
  note before it, and after a chord that nearest to its lowest note. A shadow of
  the note follows the pointer: a press on the staff writes over the note or
  rest nearest to it, in the bar that is pressed. A press behind the last note
  writes on at the end. Where a bar is too short, one between its last note and
  the bar line writes there; `→` goes there as well.
- **A chord** is written with `Shift` and a letter: the note comes above the one
  added last. That one is marked: the arrows move it by itself, an accidental
  goes to it, and `Alt`+`↑`/`↓` marks another one. With the next note the chord
  counts as one again.
- **From voice to voice.** While notes are written, `Alt`+`↑`/`↓` goes to the
  part or the voice above or below, at the same time, and the writing goes on
  there. Behind the last note of the score, choosing another voice goes behind
  the last note of that one.
- **While notes are written**, `T` holds the last one: it is written once more,
  tied. `S` begins a slur that goes on with the notes, and pressed again ends
  it. `Ctrl`/`Cmd`+`2`–`9` begins a tuplet of the chosen value. `Backspace`, or
  the button that turns notes into rests otherwise, takes back the note written
  last, or the one added last to a chord, and the next one goes in its place.
  `Escape` ends the writing. At the end of the score it selects the last note,
  and `N` goes on behind it.
- **With one note selected** and nothing being written, a letter gives it
  another pitch. Its length stays. With several selected, a letter begins to
  write at the first of them.
- **New pitches** (`P`). The letters, the piano and the staff give the notes that
  are there their pitch, one after the other. How long they are stays.
- **Bars keep their length.** A note is written over what stood there. One
  longer than the rest of its bar is split, and tied into the next bar; a bar
  that is too short is filled first. Where another ending of a repeat begins it
  stops, as that one is played another time. What is left over becomes rests. At
  the end of the score a bar is added, behind a key, a time, a clef or a label
  that is written after the last bar already. A voice that ends before the
  others gets bars of its own until it has caught up. In music without a time
  (`none`) no bar line comes by itself: the last bar grows with what is written.
- **What stands at the notes stays.** A chord symbol or a text over a note that
  is written over keeps its place in time: the new note is tied over to it. Out
  of a tuplet it goes to where the tuplet began. Words, dynamics, hairpins,
  slurs, fermatas, breath marks and jumps stay as well. What belongs to the old
  note goes with it: the shape and the colour of its head, articulations,
  ornaments, fingers, bowings, tremolo and grace notes. New pitches and new
  lengths keep all of it.
- **Note values** (`1` for a 64th to `8` for a breve, `.` for a dot, `:` for two
  dots, `0` for a rest; `Q` halves the value and `W` doubles it). With notes
  selected, they get that length: a shorter one leaves a rest behind, a longer
  one is written over what follows. Two notes of a dotted pair that get the same
  length are a pair no more. A rest for a whole bar has no dots.
- **Pitch.** A note dragged up or down moves along the staff. A finger is held
  for a moment first, and then moves it: the name of the note stands over the
  finger. A finger that does not rest scrolls the paper; a pen never does. `↑`
  and `↓` move a note by a semitone, with `Alt`+`Shift` by a line or a space,
  with `Ctrl`/`Cmd` by an octave.
- **Tied notes are one note.** A note that is held over a bar line is moved,
  given an accidental or a dot, halved, doubled, copied, cut, repeated and
  cleared as a whole. Of several selected notes each counts as far as it is
  selected.
- **Accidentals.** Flat (`-`), natural (`=`), sharp (`+`) and the double ones in
  the toolbar, the quarter tones in the palette as well. While notes are
  written, an accidental is for the next note; right after a note was added to a
  chord it goes to that one, and pressed again to the next. A key of the piano
  strip or of a MIDI keyboard gets the name it has in the key of the music, such
  as C♯ in D minor and E♭ in C major. The status line, the piano and the tag at
  the pointer call a note what it is on the staff, with the 8 of its clef; where
  a voice sounds higher or lower than it is written, the name is that of the
  written note. **F♯ ↔ G♭** gives a note the other name of the same sound. Where
  another part or voice of the staff has an accidental on the line of a note,
  earlier in the bar or at the same time, the note gets its own, a natural too.
- **Chords.** `Shift` with a letter adds a note to the selected one, and the
  palette **Selected notes** adds the one a third, a fourth, a fifth, a sixth or
  an octave above or below each of them.
- **Tuplets** (`Ctrl`/`Cmd`+`2`–`9`). One note is divided, or several that
  follow one another become the tuplet. A dotted note is divided into two, four,
  five, seven, eight or nine; three and six of them are plain notes. Any other
  tuplet is made with **A tuplet of how many notes** and **In the time of how
  many**. The second box can stay empty: the tuplet has its usual time then,
  which the box shows in grey. The notes in one can be given other values and
  dots: the tuplet keeps its time. With all of it selected, all of it gets
  longer or shorter. **Back to one note** undoes it; the chord symbols over its
  other notes stay. A single note written over the beginning of one takes its
  place, with a rest for the time that is left. Several that would begin or end
  inside one are not written, and the editor says so.
- **Ties, slurs and hairpins.** **Tie** (`T`) ties the selected notes to the
  same ones after them, in this bar or the next, or one note of a chord by
  itself. **Slur** (`S`), **Crescendo** (`<`), **Diminuendo** (`>`) and
  **Glissando** go over the selected notes, or from one selected note to the
  next. A tie in front of the endings of a repeat holds into each ending that
  begins with the same note, and is drawn into each of them. One that no such
  note follows is a short curve. A hairpin on the last note ends at the bar line
  behind it. The button is pressed where there is one already, and takes it
  away: with one note selected the innermost that begins or ends at the note, or
  goes over it, and with several that are all under slurs, those slurs. **No
  slurs** takes away every slur that begins and ends at the selected notes. A
  slur or a hairpin that begins or ends with the selected notes, but not both,
  is made as long as they are. A hairpin takes the place of the other kind over
  the same notes, and two of a kind that meet become one, unless a dynamic
  stands between them. **Dotted tie or slur** dots ties and slurs.
- **Beams.** Short notes written next to each other are joined by the groups of
  the time: `5/8` as three and two, `7/8` as two, two and three, and `2+2+3/8`
  as written. **Beam** (`J`) joins or parts the selected ones, and **Beam by the
  beat** sets a bar, or the whole score, anew. Two buttons more break the inner
  beams of notes shorter than an eighth, so that one beam goes on, or two.
- **Grace notes** (`/`). The notes written next are grace notes of the note
  selected. One is selected, moved, given another value and taken away like any
  other note. **Short grace notes** draws the stroke through them. **Grace notes
  after** writes two behind the selected note, the one below it and the note
  itself, as a trill closes, to be changed like the others; with a bar line
  selected, `/` writes in front of it. They sound at the end of the note they
  follow. Only the last part of a bar can end with them.
- **Signs.** Dynamics, articulations (`Shift`+`S`, `N`, `V` and `O` for
  staccato, tenuto, accent and marcato), ornaments, bowings, fingers, breath
  marks, tremolo and note heads, and a note shown in green. With one note of a
  chord selected, a finger or a note head goes to that note. **No signs** takes
  the dynamics, hairpins, articulations, ornaments, fingers and bowings off what
  is selected.
- **Slashes and notes without stems.** **Fill with slashes** draws a slash for
  each beat of the selected bars, to be played as the player sees fit; the chord
  symbols, texts and dynamics over the bars keep their places. A single rest
  becomes a slash with the slash head. Quarter notes are drawn without stems, as
  in chant, with the button beside it.
- `Delete` turns notes into rests, and a bar with nothing left in it into one
  rest. Of a chord with single notes selected only these go. Of several notes,
  the chord symbols and texts over them go too; over one note they stay. On a
  bar line it joins the bars; where an ending or a repeat is written, that goes
  first, one with each press. A selected change goes.
- The letters and signs work by their place on the keyboard where it writes
  another script, such as Khmer.

### Words, chords and text

- **Lyrics.** The palette **Lyrics** has a box with the words of a voice, a
  verse at a time, a line for each line of music. What is typed there shows
  under the notes at once: a space goes on to the next note, `-` parts a word
  into syllables (`Si-lent`, or `Si - lent`), `_` holds a word for one more
  note, `*` leaves a note without words, and `~`, or a no-break space, keeps two
  words on one note (`of~the`). A number in front, such as `1.`, is sung with
  the first syllable. Over the box are the voice and the verse; the last verse
  of the list is a new one, and each voice keeps the verse that was chosen for
  it last.
- **Three buttons** write these signs: **Hold over the next note**, **Part the
  word here** and **Keep two words on one note**. They go where the caret is, or
  else to the word of the selected note.
- **Part into words** parts a verse of a language that is written without
  spaces: a space between words, a hyphen between syllables. It shows where a
  language plugin with a
  [`syllablePattern`](./how-to_open-lryic.md#what-a-language-plugin-changes-in-a-preview)
  is attached and the text has such words. Words that have a hyphen already are
  left alone.
- **A verse can be pasted** in lines of any length. Words that a line of music has
  no notes for go on under the next line, in front of the words there. Where the
  music ends before the words do, the problem list names the words without a
  note.
- **Whole verses.** **Words one note on** and **Words one note back** move the
  words from the selected note to the end of the tune, over the ends of the
  lines; with nothing selected, all of them. Back they go only onto a note
  without a word. **Remove this verse** takes the verse away under every line,
  and the later ones move up.
- **Words on the staff** (`Ctrl`/`Cmd`+`L`, or a double press on a word). A box
  under the note takes a syllable: `Space` goes on to the next note, `-` ends a
  syllable of a word, `_` holds it over the next note, `*` leaves the note
  without words, and `Ctrl`+`Space` puts a blank into the syllable. Inside a
  word, `-` and `_` part it there, and the words behind it go on by one note. A
  `-` typed where the note has no word yet makes the word before it go on to
  this note. Several words can be pasted: they go to the notes one after the
  other. `↑` and `↓` go to the verse above or below. Behind the last note the
  box stays open and empty, and what is typed there is not written. `Enter` ends
  the writing, and so does `Escape`: it keeps a word at a note that had none,
  and brings back one that was there before.
- **Words stay under their notes** when the music in front of them changes, and
  when lines or bars are parted or joined. The held end of a note has no word of
  its own: words that are typed or pasted pass it, and the one in front is held
  there by itself. The words are those of the first part of a bar: the notes of
  a second part get none.
- **Chord symbol** (`Ctrl`/`Cmd`+`K`, or a double press on one). A box over the
  note, with the chords of the key to pick from. `Space` goes on to the next
  beat, also inside a long note, and `Tab` to the next note, both over the bar
  line as well; with `Shift` they go back. Over bars of rests this goes on at
  the end of the score, in a new bar each time; behind a melody the box stays
  open and empty. `Escape` keeps a new chord symbol and brings an old one back.
  `am7` is written as `Am7`. The editor says so when a text is not read as a
  chord: it stays as it is when the song moves to another key, and nothing is
  strummed for it. **No chord symbols** takes them off all that is selected,
  those on the beats of a long note too.
- **On a beat inside a long note.** `[` and `]`, or **← Beat** and **Beat →** in
  the palette **Text and chord symbols**, go from beat to beat. A chord symbol, a
  text or a dynamic is written there, and the note over it stays whole, with its
  word. It stands at a rest that is not drawn, in a second part of the bar
  (`"C"C8 & x4 "G"x4`), which goes again with the last thing written on it. The
  player strikes the chord on that beat, and a dynamic there holds for the notes
  after it.
- **Text** above, below, on the left or on the right of a note or a bar line.
  `Shift`+`Enter` begins another line. One that is selected can be put anywhere:
  drag it, with a finger after holding it a moment, or press the arrows, with
  `Shift` for ten points at a time. Nothing else moves for it. It is written
  with its place, `"@30,10 text"`, and **Set** beside **Text above**, or another
  side, puts it back in the row. Chord symbols and words stay in their rows.
  While a text is selected, `Alt`+`←`/`→` goes on to the next thing.
- **Label over this note** (`Verse`, `Refrain`) stands over the selected note,
  also inside a bar, as for a refrain that begins on an upbeat. The box shows
  the label at the note, or the nearest one in front of it in the bar, and
  changes that one. With a bar line selected it is the label of the next bar.
- **Text over this line of music**, on the left or in the middle.
- **Title and names.** The title, subtitles, the composer, the author of the
  words, the rhythm, the origin and the order of the parts (`AABB`), drawn over
  the score. The parts are played in that order once each letter of it is the
  label over the first bar of a part; `((AB)3C)2` plays `ABABABC` twice.
- **Under the music.** Verses that are printed under the score, the book, the
  source, the discography, notes, who wrote it out, the history of the music,
  and the copyright.

### Key, time, tempo and clef

- With nothing or the first bar selected, they are the score's own. With a
  later bar selected, they change from that bar on (`[K:D]`, `[M:3/4]`,
  `[Q:1/4=60]`, `[K:clef=bass]`). A selected bar line stands for the bar behind
  it. **The key of the song**, **The time of the song** and **The tempo of the
  song** take the score's own away again, or the change at the selected bar, as
  does a box that is emptied. What is in force already is not written again.
- **Only this staff**, a switch over the keys and one over the times of a score
  with several staves, sets a key or a time for the staff of the selected note
  alone. The time must have bars as long as those of the other staves, such as
  `6/8` below `3/4`.
- **Clef.** Treble, alto, tenor and bass, some of them an octave higher or
  lower, baritone, soprano, mezzo-soprano, French violin, percussion, or none.
  The notes stay as they are written and are drawn where the clef has them. A
  clef is that of the whole staff, for every voice on it and for both parts of a
  bar, from there on. Under a clef with an 8 the notes sound an octave lower or
  higher, and are called what they sound; a percussion staff is silent.
- **Key.** Major, minor, Dorian, Phrygian, Lydian, Mixolydian and Locrian, no
  key signature, or that of the Highland pipes. **A key signature of your own**
  makes each of the seven letters sharp, natural or flat. Every note keeps its
  sound, unless **Transpose the notes** says yes: then the notes and the chord
  symbols move to the new key, up, down or the shorter way. That is the whole
  score with the changes of key in it, or, with a later bar selected, the music
  from there to the next change. It keeps its mode: `Em` moves to `F#m` where
  the three sharps of A major are chosen. A percussion staff stays as it is.
- **Tempo.** A beat and a number, words (`Andante`), or both. Each box changes
  its own part and leaves the others. Words alone keep the speed there is; `a
tempo` goes back to the one before the last change, and `Tempo I` to the
  first.
- **Time.** The usual ones have a button. The box **Time signature** takes any
  other: `11/8`, `2+2+3/8` for the groups it is counted in, `3/4 2/4` for two
  times that take turns, a bar of each, `C`, `C|`, or `none` for bars of any
  length.
- **A new time moves the bar lines.** From the bar it begins at to where the
  time changes next, the bars of every voice are set by the new time. Every note
  keeps its length; one that a bar line falls into is written as two, tied, and
  a dotted pair as two notes with their own lengths (`c>B` as `c3/2B/2`). A
  pickup stays a pickup, and the last bar, and the one before the next change of
  time, are filled up with rests. A bar of rests is a bar of rests in the new
  time. Repeat signs, endings and double bar lines stay among their notes. Where
  the new time counts another beat (`3/4` to `6/8`), the short notes are beamed
  by it. Each part of a bar that has two is set by itself, and one that has
  nothing in a new bar is not written there. If a bar line would part a tuplet,
  the bars stay as they are and the problem list names them. With the old time
  chosen again, the notes that had been cut are whole again.
- **Pickup bar.** The list in the palette **Time signatures** says how long the
  first bar is, or that it is a whole one: the bars are set anew from there.
  Rests in front of the first note go. Where notes would have to go, a bar of
  rests is put in front of them, to write the pickup in. A pickup is not
  counted: the bar after it is number 1.

### Bars

- **Insert a bar before** or **after** (`Ctrl`/`Cmd`+`B`), as many as the box
  over them, **How many bars to insert**, says, and **Delete the selected
  bars**. An empty box means one bar, or as many as are selected. `Enter` in the
  box inserts the bars after the selection; then it is empty again. With nothing
  selected the bars are added at the end. New bars belong to the repeat or the
  ending of the selected one; behind the last bar of the score an ending stays
  over the bars it has. A jump, a _Fine_, a fermata or a text at the end of a
  bar stays there. A repeat end, an ending or a final bar line of a deleted bar
  stays with the music. Its changes of clef, key, time and tempo go with it
  where they say nothing any more.
- **Split the bar** begins a new bar at the selected note. **Join the bars**
  takes the bar lines between the selected bars away, or the one after the
  selected bar. Both do so in every voice; a note that sounds across a new bar
  line is tied over it, and two that were tied over a line that goes are one
  note again. A voice that has a bar line there already keeps it, so the voices
  match again.
- **Bar the notes anew** sets the bar lines by the time signature, from the
  selected bar on or in the whole score, as a new time does. Where one voice
  alone lacks a bar line it gets it first, and where a bar lacks time in one
  voice alone it is filled up with rests, so that the music behind stays side by
  side.
- **A dotted line inside a bar**, the last of the **Bar lines**, parts a long
  bar to the eye, such as a `5/4` as three and two. It comes in front of the
  selected note, in every voice that has a note there, and ends no bar: the bars
  are counted and played as without it, and a sharp or flat goes on over it. The
  button, or `Delete` on the line, takes it away again, and the notes are under
  the beams they had before. So they are when a bar is split and joined again. A
  bar with two parts has none, and is not joined with one that has.
- **Take time out** (`Ctrl`/`Cmd`+`Delete`) removes the selected notes and their
  time from the bar, in every voice, and with them changes of clef, key, time
  and tempo that say nothing any more. **Put time in** (`Insert`) puts a rest in
  front of the selection.
- **Repeats and jumps.** Repeat signs, endings by number or in words, segno,
  coda, _Fine_, _D.C._ and _D.S._ An ending can be for several times: `1,3`,
  `1-3`, `1.2.`. Endings in words (`last time`) take turns as they stand, the
  last one for every time that is left. Where a line of music ends, the start of
  a repeat and the number of an ending are written at the start of the next
  line, over the bar they begin with. A line break or a join moves them there
  and back. An ending goes on to the next repeat sign, double bar line or
  ending; **No ending**, in a later bar, ends it in front of that bar, and in
  the bar where it begins it takes the ending away. The button of the same
  ending, in the bar right behind its bracket, takes that bar in. What is
  written behind an ending at the end of the score does not come under its
  bracket. The transport plays the repeats, the endings, the jumps and the order
  of the parts.
- **Rests of several bars.** **Gather empty bars** makes one rest of the empty
  bars around the selected one, **Bars of this rest** says how many bars it
  lasts, or makes that many of any empty bar, and **Write rests out** writes it
  bar by bar.
- **Second parts.** A bar can have up to four parts: other notes at the same
  time, on the same staff. `Alt`+`1`–`4`, or the list **Part of the bar** in the
  toolbar, takes the selected notes to another part, which is made where the bar
  has none. A held note goes as a whole and one note of a chord by itself, with
  their words and signs; rests stay in their place. With no note selected, and
  while notes are written, it is the part to write in, as with **Write a second
  part**. **Exchange the parts** swaps the first two of the selected bars, and
  of those that a slur, a tie or a hairpin leads on into, and **Remove this
  part** takes one out. Where a part ends before its bar does, the problem list
  says so, and **Fix** writes the rests.
- **Hide the rest** keeps the time of a rest and does not draw it.
- **Layout.** **Line break** breaks the line after a bar or joins two lines.
  **New line at this note** begins a line with the selected note, also inside a
  bar, as hymnals do where a phrase begins on an upbeat; at the first note of a
  line it joins that line to the one before. Every voice breaks at the same
  time, so a note must begin there in each. **Bars in a line** sets as many in
  every line of the score, and a line that ends in the middle of a bar takes the
  rest of the bar in. **More room** and **Less room** move a note away from the
  one before it.
- **Over a line of music**, that of the selected note, or of lines joined by `\`
  the first: more space or less, a short **Dividing line**, and **New page**,
  where the next page begins in print and in Word. On the paper a line of dashes
  stands there. The first line of music begins no new page.
- **Bar numbers.** The bars are numbered at each line, one by one, or every 5 or
  10 bars, from the number that is set for the first one, wherever the lines
  break. A pickup has no number unless one is set for the first bar. The bars of
  a second ending have the numbers of the first.

### Voices and staves

- **Add a voice** on a staff of its own, in the treble or the bass clef, or
  remove one. A new voice has the bars, the times and the keys of the others. So
  has one that a score written as text names and has no music for: its staff
  opens with rests to write over.
- **Share the staff above** sets two voices on one staff, which is in the clef
  of the first of them. Where one of the clefs has an 8, the notes are written
  an octave higher or lower, so that they sound as before, and back again when
  the voice leaves. As long as the editor is open, a voice that goes back to a
  staff of its own leaves the braces, the brackets and the order as they were.
  **Move the voice up** and **down** change the order.
- **Color of this voice** draws the notes of a voice in red, blue, green, brown,
  violet or gray, in the previews and exports too. **The usual color** takes it
  away. It is written as `%%voicecolor red` behind the `V:` of the voice; a
  score that names no voice gets a `V:1` for it.
- A brace, a bracket and bar lines that run through join all the staves, or a
  staff with the one above it. They are written as one `%%score` line.
- Every voice begins its lines of music at the same bars. Where a score written
  as text does not, it is drawn and played bar beside bar all the same, the
  problem list says so, and **Fix** gives the voices the same lines.
- A voice has a name, drawn in front of its first staff, and a short one for the
  staves after it. It can sound higher or lower than it is written, and its
  chord symbols with it, have its stems all up or all down, and be written in
  small notes or on a staff of one line.
- **Above or below.** The words and the dynamics of a voice can be written above
  its staff, its ornaments and its chord symbols below it. By themselves
  dynamics are below the staff, and above it from the first line of music on
  that has words. Ornaments, fingers and fermatas are above it, and below it for
  the second part of a bar and for a voice that shares the staff of another.
  There the dots, lines and accents of both stand at the ends of the stems.
- **One row for the chord symbols.** Those of all parts and voices of a staff
  share a row, and keep clear of each other. A text goes over them where it would
  be in the way.

### Look of the score

Boxes around the labels over the bars, or around the numbers of the bars; the
tempo played but not drawn; the figures of the chord symbols small and raised;
grace notes without a slur; a new key drawn only where it begins, not at the end
of the line before; the title on the left; level beams; the last line of music as
wide as the others. Each is a switch, written as a line of the score
(`%%partsbox 1`).

**Empty staves hidden** leaves a staff out of every line of music it only rests
in. Of a line in which all of them rest the top one stays, and so does a staff
with a chord symbol or a text over a rest. A staff that is left out is still
played.

**Lines further apart** and **Lines closer** set the least distance between two
lines of music, **Staves further apart** and **Staves closer** that between the
staves of one line. Words and chord symbols between them may take more. Verses
and lines of text in letters with signs over and under them, such as Khmer, are
set further apart than others by themselves.

### Fonts

Every kind of text has a font of its own: the title, the subtitle, the composer
with the author and the origin, the rhythm, the tempo, the labels, the chord
symbols, the texts at the notes, the lyrics, the names of the voices, the numbers
of the bars, the endings and the tuplets, the text over a line of music, the
verses under it, and the book, source, notes and history. **Which texts** picks
the kind; a text that is pressed on the paper picks its own. Then come the
family, the size in points, bold, italic, underlined and, for most of them, a
box. A font holds for every text of its kind.

- 12 points is the size of the text around the score. By itself a title has 15,
  the numbers of the bars, endings and tuplets have 9, and all others 12.
- **Font of the page** follows the page the score is on. Letters a chosen family
  lacks, such as Khmer, are drawn in the font of the page as well.
- **The usual font** takes back what was set.

### Copy, cut and paste

The selected notes and rests are kept in the editor and written again where the
selection is, with their words, chord symbols, texts, signs, slurs, beams and
grace notes. They are written over as much time as they take. Of notes that do
not follow one another, the time between them is a rest. What was copied from
several voices is written into the selected voice and those below it, and what
was copied from two parts of a bar into two parts: the second is made where the
bar has none.

- **What was there goes.** Whole bars, and notes copied with every part that
  sounds with them, take the place of all that was in the voice. Where one part
  of several was copied, the others stay. A slur, a hairpin or a glissando over
  the notes that go does not hold for those that come.
- **Beams** are kept where the notes come to the same place in the beat.
  Anywhere else the notes are beamed by the time.
- **Changes of clef** go along, and the old clef is said again behind them. Keys
  and times are not copied.

A word, a chord symbol, a text or a sign at a note is copied by itself when it
is selected by itself. A text is then written at the first of the selected
notes, and a sign, such as an accent, at each of them.

In the palette **Selected notes**, **Paste twice as long** and **Paste half as
long** change every note on the way. **Paste the chord symbols only** writes the
chord symbols of what was copied over other notes, at the same distances, as for
a second verse with the same harmony and another melody. Chord symbols that
stood there go; notes, words and texts stay.

**Repeat notes** (`R`) writes the selected notes once more, right after
themselves, in every voice they are of. The chord symbols, texts, dynamics and
words that stand there stay; those of the repeated notes go along to a bar that
has none. Slurs that stood there give way. While notes are written, it writes
the last one again, with its signs.

What was copied is still there when another score of the page is opened, so
notes can be carried from one score to another: they are written as they sound,
in the key and the note lengths of the score they come to, and so are their
chord symbols. It is the editor's own clipboard, not the computer's.

### What is changed in Source

Nearly everything the notation can say has a button. What is left is written as
text, in the popup's own **Source**: comments, settings of a printed page such as
its margins, and what the checker cannot read. A sign or a character nobody knows
stays where it is while the notes around it are changed. Where it cannot be told
how long a bar is — a length apart from its note, an open quote, brace or
bracket — the bar is drawn and can be selected, but not changed until that is put
right, and the editor says so. The bars around it can be. A score whose music is
all taken out there gets a bar of rests to begin with again.

A tuplet stays inside one bar, so none is written over a bar line and no bar
line is set into one. A bar with a second part stands on one line of music: two
lines are joined where one is written into a bar that stands on both.

`Ctrl`/`Cmd`+`K`, `Ctrl`/`Cmd`+`F`, `F6` and a few other keys may be taken by
the program the page runs in; the buttons, and `Tab`, work there.

### Sound

The editor is heard through the page's player. With an `OpenLyricPluginPlayer`
attached on the page, the title bar has a transport: play, stop, loop,
metronome, the chord symbols strummed where the score has any, and the speed. A
note sounds as it is selected, by a press or by the keys, written, moved or
given an accidental, and with the one an interval button writes over it. The
instrument is the one chosen in the preview. Without the plugin the editor is
silent and shows no transport.

- **Play** (`Space`) begins at what is selected. A bar line stands for the bar
  behind it, and a key, a time, a tempo, a clef or a label for the note behind
  it. With nothing selected it begins at the beginning. After a pause it goes on
  where it stopped, or begins at what was selected since. `Shift`+`Space` stops.
- **Loop** goes over the selected notes where there are several, from the first
  to the end of the last, or else over the whole score. Another selection made
  meanwhile holds from the next round.
- **The paper goes along with the music**, a whole line at a time, until it is
  scrolled by hand, or something is selected or written elsewhere. It goes along
  again after **Play**, or once the music comes into sight. A press on a note
  while it plays goes on from there; one with `Shift` or `Ctrl`/`Cmd` only
  selects.
- **An edit while it plays**, or a new tempo, keeps the bar and the beat it is
  at. The clock counts at the chosen speed.
- Opening the editor stops what the page plays. A percussion staff makes no sound.

**MIDI** appears where the browser has Web MIDI. The browser is asked for
access only when it is pressed.

### Labels

The editor's texts are in English, and in the language of the preview's labels
where a language plugin brings `labels` for the song (see
`how-to_open-lryic.md`): on a standalone preview and on one mounted with
`adoptContainer` alike. On the latter the page around the popup stays as the
host wrote it. A text with no entry in `labels` stays in English. For screen
readers, the popup says in `lang` which of the two it is in, and the notation in
**Source** is marked `en`.

What people search by in their language comes from the `search` of a language
plugin (see `how-to_open-lryic.md`).

---

## Styling

| Selector or variable     | What it is                                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `.ol-score`              | One score. Its `color`, `font-family` and `font-size` are what the staves are set in.                                               |
| `.ol-score__staves`      | The drawn staves (`role="img"`, labelled _Sheet music_).                                                                            |
| `.ol-score__system`      | One line of music, an `<svg>`. With `.ol-score__system--page` it begins a new page in print.                                        |
| `.ol-score__chord`       | A chord symbol over the staff.                                                                                                      |
| `--ol-score-chord-color` | The colour of the chord symbols.                                                                                                    |
| `.ol-score__source`      | The notation as text, while there are no staves.                                                                                    |
| `.ol-score__problem`     | The line that says a score could not be drawn.                                                                                      |
| `data-ol-score-offset`   | On every note, rest and bar line: where it is written, as an index into the score's tune (`data-ol-score-tune` on the `.ol-score`). |

A change of font, font size or width is noticed and drawn. Changing the colour
needs no new drawing.

The score editor:

| Selector or attribute           | What it is                                                                                                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.ol-preview-fence__score-edit` | The button on a `Score` card that opens the editor.                                                                                                                                 |
| `data-ol-score-editing`         | `enabled` on the Markdown preview while an editor can open. The button shows when `data-ol-section-editing` is `enabled` as well.                                                   |
| `.ol-score-editor`              | The popup, a `<dialog>` in the preview's panel. It takes the page's theme variables (`--surface`, `--ink`, `--muted`, `--line`, `--heading`, `--accent`), with defaults of its own. |
| `data-mode`                     | On the popup: `select`, `note` or `lyrics`.                                                                                                                                         |
| `data-palettes`                 | On the popup: `open` or `closed`.                                                                                                                                                   |

---

## Limits

- It draws; it does not play. `OpenLyricPluginPlayer` does.
- It reads ABC notation only. A MusicXML, MIDI or MuseScore file has to be
  converted to ABC first.
- The score editor writes what the notation can say. It has no mixer, no
  separate sheets for single instruments, no page layout beyond where a new page
  begins, and no file import or export of its own; the score is exported with the
  song.
- A new page is not seen on slides and in pictures.
- In the editor a new time signature moves the bar lines, not the notes: the
  music is as long as it was, so it may take more bars or fewer.
