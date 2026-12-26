# Open Lyric — notation schema

The complete grammar of the Open Lyric song notation: the fenced sections a
document may contain, the `Config` metadata fence, the inline chord/bar/directive
syntax, sheet music, the compact `Structure` codes, and every diagnostic the
validator emits.

Everything here is what the parser and validator actually enforce. Patterns are
written as JavaScript regular-expression sources.

---

## 1. Document shape

An Open Lyric document is a **Markdown file**. Anything outside an `ol:` fence is
ordinary Markdown and is not validated as notation.

Each song section is a fenced block whose info string starts with `ol:`:

````text
```ol:Verse 1
Morning breaks with mercy on the water
```
````

| Rule            | Value                                                             |
| --------------- | ----------------------------------------------------------------- |
| Fence open      | `^\s*```ol:(.*)$` — the capture is the header, plus optional index |
| Fence close     | `^\s*```\s*$`                                                     |
| Header, plain   | `^<Header>$`                                                      |
| Header, indexed | `^<Header>(?:\s+([1-9]\d*))?$` (only where numbering is allowed)   |
| Comment line    | `^\s*//` — valid in every fence                                   |

- Header spelling is **case-sensitive and exact**. `ol:config` is rejected; use
  `ol:Config`.
- **Part name** is the fence's identity: the header, plus `" " + index` when
  numbered (`Verse 2`). `Structure` and the duplicate check both work on part
  names.
- Each part name may be declared **once** per document.
- `ol:Config` is **required**. Every other section is optional.
- Comment lines are ignored by validation and shown in the preview (muted)
  unless comments are turned off. `Config` comments always stay hidden — they
  surface as strumming-pattern labels instead.

---

## 2. Sections

| Header         | Kind         | Numbered | Structure code | Body rule     |
| -------------- | ------------ | -------- | -------------- | ------------- |
| `Config`       | config       | no       | —              | config        |
| `Intro`        | intro        | no       | `I`            | mixed         |
| `Verse`        | lyric        | yes      | `V`            | lyric         |
| `Pre-Chorus`   | lyric        | yes      | `P`            | lyric         |
| `Chorus`       | lyric        | yes      | `C`            | lyric         |
| `Post-Chorus`  | lyric        | yes      | `X`            | lyric         |
| `Final-Chorus` | lyric        | no       | `F`            | lyric         |
| `Bridge`       | lyric        | yes      | `B`            | lyric         |
| `Refrain`      | lyric        | yes      | `R`            | lyric         |
| `Tag`          | lyric        | yes      | `T`            | lyric         |
| `Note`         | lyric        | yes      | `N`            | lyric         |
| `Instrumental` | instrumental | yes      | `IS`           | progression   |
| `Interlude`    | instrumental | yes      | `L`            | progression   |
| `Turnaround`   | turnaround   | yes      | `TU`           | mixed         |
| `Outro`        | outro        | no       | `O`            | mixed         |
| `Breakdown`    | freeText     | yes      | `D`            | free text     |
| `Vamp`         | freeText     | no       | `A`            | free text     |
| `Solo`         | freeText     | yes      | `S`            | free text     |
| `Score`        | score        | yes      | —              | score         |

### Body rules

**`lyric`** — free lyric text. Only two things are checked: every `[` must open a
valid chord annotation and close on the same line, and a bare `]` is an error.
Leading and interior `|` bar markers are allowed for bar-aligned lyrics. A
rendered preview shows each one in the chord row, above the syllable it leads —
with its chord when one follows (`|[G]`, `||[G]`, `| [G]`), alone when none
does (`ទោស​|សោះ`), so a line of bars and no chords still gets a chord row. The
plain-text render lifts only a bar written directly against a chord and keeps
the others in the lyric line. An indented line under a lyric line reads as its
**translation line**.

**`progression`** (`Instrumental`, `Interlude`) — the whole body is joined into
one chord progression. It may open with a single `{c: …}` cue directive;
everything after that must be bar tokens, chord symbols and `(Nx)` repeat
suffixes. No lyric text.

**`mixed`** (`Intro`, `Outro`, `Turnaround`) — each line is classified on its own.
A line reads as a **progression** when it contains a `|` *and* at least one
whole-token chord symbol, or when it starts with `{p:` / `{c:`. Every other line
reads as a **lyric** line. This is what lets a sung intro sit under the
progression that sets it up.

> Caution: a lyric line that uses `|` separators *and* contains a standalone
> chord-looking word (`| Hello | D |`) is classified as a progression, and its
> words are then flagged as invalid tokens. Attach chords as `[D]` annotations
> instead.

**`free text`** (`Breakdown`, `Vamp`, `Solo`) — not validated. Spoken cues,
ad-lib directions, arrangement notes: anything.

**`score`** (`Score`) — sheet music in ABC notation, described under
[Sheet music](#sheet-music). None of §3 applies here: `[G]` is a note struck
alone, and the chord symbol over a note is written `"G"`.

### Sheet music

A `Score` holds one tune — the whole song or a part of it — in
[ABC notation](https://abcnotation.com/wiki/abc:standard:v2.1). Two scores are
two arrangements, such as the melody and the piano part. The two hands of one
piano part are two voices of one score.

````text
```ol:Score 1
// The melody, with chords and words
L:1/8
"C"(G>A)G E3 | (G>A)G E3 | "G"d2 d B3 | "C"c2 c G3 |
w: Si-_lent night, ho-_ly night, all is calm, all is bright.
```

```ol:Score 2
// For piano: two voices on two staves, joined by a brace
%%score {RH | LH}
L:1/8
V:RH clef=treble
V:LH clef=bass
[V:RH] "C"(G>A)G E3 | "G"d2 d B3 | "C"!fermata!c6 |]
[V:LH] C,E,G, CG,E, | G,,B,,D, G,D,B,, | [C,G,]6 |]
```
````

- **List it in the `Config`.** The lyric preview shows the scores that
  `- Score Notation: Score 1, Score 2` names, and no other (§4).
- **The `Config` fills in the rest.** A score that has no `K:`, `M:` or `Q:`
  line of its own has the song's `Key`, `Time` and `Tempo`. A tempo counts the
  lower number of the time: `70bpm` in `6/8` is 70 eighth notes a minute.
- **`L:` is how long a plain `C` lasts.** Without it that is `1/8`, or `1/16`
  in a time shorter than `3/4`. The time above the music counts, not one the
  music changes to.
- **No `X:` line is needed**, and an empty line does not end the tune.
- A comment starts with `//` at the start of a line, or with `%` anywhere.

| Written                         | Means                                                                 |
| ------------------------------- | --------------------------------------------------------------------- |
| `C D E F G A B c d e f g a b`    | Notes. `C` is middle C, `c` the C above; each `,` is an octave down, each `'` one up |
| `^F` `_B` `=c`                   | Sharp, flat, natural, to the end of the bar; `^^` and `__` are double, `^/` and `_/` a quarter tone |
| `C2` `C/2` `C3/2`                | Two, a half, one and a half times `L:`                                 |
| `C0 D0 E0`                       | Quarter notes without stems, as in chant, whatever `L:` is, with a blank between them |
| `z2` `Z` `Z4` `x`                | A rest, a rest of a whole bar, one of four bars, a rest that is not drawn |
| `y`                              | Room: moves the next note to the right and takes no time               |
| `[CEG]2`                         | Notes struck together                                                 |
| `"Am7"C`                         | A chord symbol over the next note                                     |
| `"^softly"C` `"_low"C` `"<left"C` `">right"C` | Text above or below the next note, on its left or its right |
| `"@30,10 text"C`                 | Text at a place of its own, 30 points to the right of the next note and 10 up. Nothing else moves for it. `;` begins another line under it |
| `\|` `\|\|` `\|]` `\|:` `:\|` `::`  | Bar lines: single, double, final, and repeat signs                      |
| `\|1 … :\|2 …`                   | First and second ending. Where one begins with a line of music, `[1` or `[2` starts that line, as `\|:` does: a sign is drawn on the line it is written in. An ending can be for several times (`[1,3`, `[1-3`) or in words (`["last time"`); those in words take turns as they stand |
| `\| [\|]`                       | One thin bar line at which the bracket of an ending stops              |
| `C4 .\| D4`                     | A dotted line inside a bar, to show its groups. It ends no bar, a sharp or flat goes on over it, and a line of words does not count it |
| `C2-C` `(CDE)`                   | A tie to the same note right behind it, a slur; `.-` and `.(` draw them dotted |
| `C4 E4 & G,8`                    | A second part in the same bar, on the same staff: `&` goes back to the start of the bar. Each part lasts as long as the bar |
| `"C"C8 & x4 "G"x4`               | A chord symbol, text or dynamic on a later beat of a long note: at a rest that is not drawn, in a second part |
| `(3CDE`                          | A tuplet: three notes in the time of two                              |
| `(5:3:5CDEFG`                    | A tuplet that says it all: five notes in the time of three. A plain `(5`, `(7` or `(9` takes the time of two |
| `C>D` `C<D`                      | Dotted: the first note longer, or the second                          |
| `{ga}C` `{/g}C`                  | Grace notes; with a `/` there is a stroke through them                  |
| `!fermata!C` `.C`                | A decoration on the next note; `score.decorations` in §8.1 lists them   |
| `!segno!` `!coda!` `!fine!` `!D.C.!` `!D.S.alcoda!` | A jump and the places it goes to, at a note or in front of a bar line. The player follows them |
| `K:` `M:` `L:` `Q:`              | Key, time, note length, tempo: on a line of their own or as `[K:G]` within the music |
| `Q:1/4=96` `Q:"Slowly" 3/8=60` `Q:"Freely"` | A tempo: how many of a note come in a minute, words, or both. A number alone, `Q:96`, counts the lower number of the time; words alone keep the number in force, at first the song's |
| `M:3/4 2/4` `M:3+2/8`            | Two times that take turns: a bar is as long as either; one time of five, in groups |
| `%%score {RH \| LH}`            | The staves: a name is a voice, `{ }` a brace, `[ ]` a bracket, `( )` voices on one staff, in the clef of the first one named |
| `V:RH clef=bass` `[V:RH]`        | A voice and its clef; the music after it belongs to that voice. Every voice begins its lines of music at the same bars |
| `T:` `C:` `P:A`                  | A title over the staves, the composer, the label of a part. In front of `K:`, `P:ABA` is the order the parts are played in, once each letter is a label in the music |
| `[r:section Verse 1]`            | Not drawn: a part of the song begins at the next note, for a page that follows the music (`watchElements` of the player). A label, `P:Verse 1`, says the same and is drawn. On a line of its own without the brackets, `r:` is a remark and nothing else |
| `A:` `R:` `O:`                   | The author of the words, the rhythm, the origin: over the staves as well |
| `B:` `S:` `D:` `N:` `Z:` `H:`    | The book, the source, the discography, notes, who wrote it out, the history: under the score |
| `%%barnumbers 1`                 | A number over every bar; `5` over every fifth, `0` at each new line     |
| `%%setbarnb 17`                  | The first bar is number 17. Without it a pickup is not counted: the bar after it is number 1 |
| `%%partsbox 1` `%%titleleft`     | The labels of the parts in boxes; the title on the left                |
| `%%jazzchords`                   | The figures of the chord symbols small and raised                      |
| `%%printtempo 0` `%%graceslurs 0` `%%keywarn 0` | Not drawn: the tempo; the slurs of grace notes; a new key at the end of the line before it |
| `%%measurefont 9 box` `%%flatbeams` `%%stretchlast 1` | The numbers of the bars in boxes; beams level; the last line of music as wide as the others |
| `%%staffnonote 0`                | A staff is left out of the lines of music it only rests in            |
| `%%vocal above` `%%dynamic above` `%%volume above` `%%ornament below` `%%gchord below` | The words, the hairpins, the other dynamics, the ornaments or the chord symbols on the other side of the staff: of the voice whose `V:` stands before the line, in front of every `V:` of all voices. By themselves ornaments are above, and below for a second part (`&`) and a voice that shares the staff of another |
| `%%voicecolor red`               | The color of the voice whose `V:` stands before the line: one word, or a color of a web page in quotes, `"#c00000"`. In a score that names no voice it does nothing |
| `%%titlefont Georgia 18 bold`    | The font of one kind of text: a family, points (12 is the size of the text around the score), `bold` `italic` `underline` `box`. Also `subtitlefont` `composerfont` `infofont` `tempofont` `partsfont` `gchordfont` `annotationfont` `vocalfont` `voicefont` `measurefont` `repeatfont` `tripletfont` `textfont` `wordsfont` `historyfont` |
| `%%staffsep 66` `%%sysstaffsep 56` | The least distance between lines of music, and between the staves of one, in points |
| `%%vskip 20` `%%sep` `%%newpage` | Over the next line of music: more space, in points; a short line across; the beginning of a new page, in print and in Word |
| `%%text …` `%%center …`          | A line of text between two lines of music; for several, `%%begintext`, the lines, `%%endtext` |
| `%%abc-copyright …`              | The copyright, under the score                                         |
| `w:` `W:`                        | Words under the line of music above; a verse under the whole score     |
| `\` at the end of a line         | The music goes on in the next line, without a new staff                 |

In a `w:` line every word goes to the next note. `-` splits a word over two
notes, `_` holds it for one more note, `*` leaves a note without a word, `~`
keeps two words on one note, and `|` moves on to the next bar. A zero-width
space (U+200B) goes to the next note as a space does, so Khmer words with their
breaks marked need nothing else.

The first `w:` line below a line of music is its first verse, the next one its
second. A `\` at the end of a `w:` line joins the next one to it: the two are one
verse. A remark, a `%%` line or a field may stand between the music and its
words. An accent is written as the letter, `é`, or as `\'e`.

The validator checks four things (§6):

- **Every line is notation.**
- **Everything written is drawn.** What would leave no trace on the staff, or
  another one than it says — a slur with one end, a sign with no note, a note
  longer than any there is — is reported.
- **Every bar fills its time signature.** Only these may be shorter: the first
  bar (a pickup), the last bar of a score that has a pickup or ends in a repeat
  sign, a bar next to a repeat sign or a double bar line, and a last bar that
  has no bar line yet. `M:none` sets no length.
- **Every word has a note to sit under.** A note may go without a word.

---

## 3. Inline notation

### Chord symbol

```text
[A-G](?:#|b)?(?:(?:maj|min|m|dim|aug)(?:2|4|5|6|7|9|11|13)?|sus(?:2|4)?|(?:add|no|omit)(?:2|4|5|6|7|9|11|13)|(?:2|4|5|6|7|9|11|13))?(?:\/[A-G](?:#|b)?)?
```

- **Root** — `A`–`G`, with an optional `#` or `b`.
- **Decoration** — at most **one** of: a quality (`maj`, `min`, `m`, `dim`, `aug`)
  with an optional extension; `sus` / `sus2` / `sus4`; `add`/`no`/`omit` +
  extension; or a bare extension.
- **Extensions** — `2 4 5 6 7 9 11 13`.
- **Slash bass** — optional `/<root>`, e.g. `D/F#`.

Valid: `C` `Am` `Bm7` `Em7` `Cadd9` `Gsus4` `Cmaj7` `D/F#` `F#m` `Bb` `Ebm` `A/C#`

Invalid: `C7sus4` (two decorations) · `Cm7b5` (no altered fifth) · `H` (root must
be `A`–`G`) · `Gadd` (`add`/`no`/`omit` need an extension)

### Chord annotation

`^\[<chordSymbol>\]$` — placed inline, immediately before the syllable the chord
lands on:

```text
[D]You turn the darkest night to [A/C#]morning
```

### Bar tokens

`||:` `|:` `:||` `:|` `|`

### Repeat suffix

`^\([1-9]\d*x\)` — `(2x)`, `(4x)`, `(12x)`.

Rejected: `(02x)` `( 2x)` `(2x )` `(x2)` `(2X)`.

Progression lines only (`Instrumental`, `Interlude`, and progression lines inside
`Intro`/`Outro`/`Turnaround`). Inside a `Structure` value the compact form `x2` is
used instead — note the reversed order.

### Directives

A directive must be the **first token** of its line (mixed sections) or of the
body (`Instrumental` / `Interlude`).

| Directive          | Pattern                            | Example             | Allowed in                                                     |
| ------------------ | ---------------------------------- | ------------------- | -------------------------------------------------------------- |
| Strumming pattern  | `^\{p:\s*#[1-9]\d*\s*\}`           | `{p: #2}`           | `Intro`, `Outro`, `Turnaround`                                  |
| Arrangement cue    | `^\{c:\s*[A-Za-z0-9 +\-\/#]+\s*\}` | `{c: Piano + Pads }` | `Intro`, `Outro`, `Turnaround`, `Instrumental`, `Interlude`     |

`{p: #N}` selects the Nth pattern from the `Config` `Strumming Patterns` list
(1-based, in listed order). `{c: …}` accepts letters, digits, space, `+`, `-`,
`/` and `#` only. The previews and their exports show what a directive says
without its marks: _Piano + Pads_, and `#2` as a link to that pattern (in the
HTML the marks are in `.ol-preview-directive__mark`).

### Markdown inside fences

`**bold**`, `*italic*` and `<font color="#0f766e">colored</font>` render inside
fence bodies and do not interfere with chord alignment.

### Translation lines

An indented line directly under a lyric line renders paired with it, and may omit
chord annotations:

```text
|[Bm7]Holy are You Lord |[G]Faithful are You Lord
	Holy are You Lord  Faithful are You Lord
```

---

## 4. The `Config` fence

Field lines take the form `- Field: value`. Indented continuation lines are
allowed **only** under `Description`, `Attachments` and `Strumming Patterns`.

| Field                | Required | Notes                                                     |
| -------------------- | -------- | --------------------------------------------------------- |
| `Title`              | **yes**  |                                                           |
| `Subtitle`           | no       |                                                           |
| `Description`        | no       | multiline                                                 |
| `Artist`             | no       |                                                           |
| `Lyricist`           | no       | free text — who wrote the words                           |
| `Composer`           | no       | free text — who wrote the music                           |
| `Translator`         | no       | free text — who translated the words                      |
| `Copyright`          | no       |                                                           |
| `Publisher`          | no       | free text — the rights holder                             |
| `CCLI`               | no       | `^[1-9]\d{0,7}$` — e.g. `7068424`                         |
| `Locales`            | no       | comma-separated, from the closed tag set                  |
| `Key`                | no       | enum                                                      |
| `Capo`               | no       | a fret from 1 to 11, e.g. `2`                             |
| `Tempo`              | no       | `^[1-9]\d*bpm$` — no space, e.g. `68bpm`                  |
| `Time`               | no       | enum                                                      |
| `Duration`           | no       | `^\d{1,2}:[0-5]\d$` — e.g. `4:30`                         |
| `Theme`              | no       |                                                           |
| `Structure`          | **yes**  | see §5                                                    |
| `Score Notation`     | no       | comma-separated `Score` sections, e.g. `Score 1, Score 2` |
| `Genre`              | no       |                                                           |
| `Style`              | no       |                                                           |
| `Keywords`           | no       | comma-separated free text                                 |
| `Scripture`          | no       | free text — Bible passages, `;`-separated                 |
| `Year`               | no       | `^[1-9]\d{3}$` — four digits, e.g. `2024`                 |
| `Melody`             | no       | free text — the tune the lyrics are sung to               |
| `Album`              | no       | free text — the album the song appears on                 |
| `Songbook`           | no       | free text — hymnal and number                             |
| `Version`            | no       | a number or dotted numbers, e.g. `1` or `2.3.4`           |
| `Attachments`        | no       | multiline, one URL per line                               |
| `Strumming Patterns` | no       | multiline; alias `Strumming Pattern` is accepted          |

**`Key`** — `C Db D Eb E F F# Gb G Ab A Bb B Am Bbm Bm Cm C#m Dm D#m Ebm Em Fm F#m Gm G#m`

**`Time`** — `4/4 2/2 2/4 3/4 3/8 6/8 9/8 12/8`

**`Locales`** — comma-separated tags from a **closed set** (the Windows LCID tag
list, 229 entries: `en-US`, `km-KH`, `fr-FR`, `zh-CN`, …), written as listed:
`en-us` is an error whose message names the listed `en-US`, and whose quick
fix writes it (§6). Duplicates and
empty entries are errors too. The complete list is enumerated in the grammar
JSON of §8, under `config.locales.values`.

**`Score Notation`** — the sheet music the song shows, as part names separated
by commas: `- Score Notation: Score 1, Score 2`. The lyric preview, the plain
text and the pictures of a slide deck show those scores, in that order, and no
other: without the field they show none. Each entry must be a `Score` section
the document declares, listed once. It is no part of the running order:
`Structure` never names a score (§5).

**`Keywords`** — free-text search terms on one line, separated by commas:
`- Keywords: grace, morning, worship`. Any script is fine; nothing is checked
beyond the value being present. The song object (§8.2) carries them as a list.

**`Year`** — the year the song was written or released, as four ASCII digits
(`2024`). A two-digit year, a range (`2023-2024`) or other-script digits are
reported.

**`Melody`** — the tune the lyrics are sung to, typically the name of an
existing melody (`- Melody: Amazing Grace`). Free text, like `Genre`.

**`Album`** — the album the song appears on (`- Album: Songs of the Morning`).
Free text, like `Genre`.

**`Lyricist`**, **`Composer`**, **`Translator`** — who wrote the words, who
wrote the music, and who translated the words: free text, names separated by
commas if there are several (`- Lyricist: Isaac Watts`). They sit beside
`Artist`, which stays the general credit (often the performer); none of them
is required, and none replaces another.

**`Publisher`** — the rights holder, free text (`- Publisher: Hope Music`).
`Copyright` stays the copyright line itself.

**`CCLI`** — the song's CCLI number, for churches reporting under a CCLI
licence: one to eight ASCII digits, no leading zero (`- CCLI: 7068424`).
`#7068424`, `CCLI 7068424` and `7 068 424` are reported, with a fix that
writes the digits alone.

**`Capo`** — the fret a guitarist puts the capo on, `1` to `11`
(`- Capo: 2`). It is information for the player and is shown beside `Key` on
the song's meta line (`Key: G · Capo: 2 · Time: 4/4`); the chords stay as
written and transposition does not change it. `capo 2`, `2nd fret` and
`fret 2` are reported, with a fix that writes `2`.

**`Duration`** — how long the song lasts, as minutes and seconds
(`- Duration: 4:30`). `4 : 30`, `4.30`, `4m30s` and `4 min 30 sec` are
reported, with a fix that writes `4:30`.

**`Scripture`** — the Bible passages the song draws on, free text, several
separated by semicolons (`- Scripture: Psalm 23; John 10:11`).

**`Songbook`** — the hymnal or songbook the song belongs to and its number
there, free text (`- Songbook: ទំនុកខ្មែរបរិសុទ្ធ, ០១`). Keep the number here
rather than in `Title`.

**`Version`** — the version of this song document: a whole number (`1`) or
numbers joined by dots (`2.3.4`), any count of them. Pattern:
`^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*))*$`.
ASCII digits only, with no leading zero (`1.02`), no `v` prefix and no suffix
(`1.0-beta`). It is read as text, so `1.10` and `1.1` are different versions.

**`Attachments`** — one per line, either a bare URL or a Markdown link:

```text
- Attachments: https://example.com/audio/demo.mp3
	[Piano Chart](file:///C:/Charts/song.pdf)
```

Pattern: `^(?:(?:[A-Za-z][A-Za-z0-9+.-]*:\/\/\S[^\r\n]*)|\[[^\]\r\n]+\]\((?:[A-Za-z][A-Za-z0-9+.-]*:\/\/\S[^\r\n)]*)\))$`.
Detected types: `youtube`, `audio`, `video`, `pdf`, `image`, `other`.

**`Strumming Patterns`** — one pattern per indented line. Step characters:
`d D v V u U ^ x X 1 * + - _ . 0`; separators `|`, space and tab. A `//` comment
line above a pattern becomes its label in the preview. Patterns are numbered from
1 in listed order and referenced by `{p: #N}`.

```text
- Strumming Patterns:
	// Slow rolling pulse
	d--u-- | d-u---
```

---

## 5. `Structure`

The performance order of the song, written as one compact token string —
no whitespace, no separators.

```text
- Structure: IV1x2CV1V2CO
```

| Code | Section        | Numbered | Code | Section      | Numbered |
| ---- | -------------- | -------- | ---- | ------------ | -------- |
| `I`  | Intro          | no       | `IS` | Instrumental | yes      |
| `V`  | Verse          | yes      | `L`  | Interlude    | yes      |
| `P`  | Pre-Chorus     | yes      | `D`  | Breakdown    | yes      |
| `C`  | Chorus         | yes      | `R`  | Refrain      | yes      |
| `X`  | Post-Chorus    | yes      | `T`  | Tag          | yes      |
| `F`  | Final-Chorus   | no       | `TU` | Turnaround   | yes      |
| `B`  | Bridge         | yes      | `A`  | Vamp         | no       |
| `N`  | Note           | yes      | `S`  | Solo         | yes      |
| `O`  | Outro          | no       |      |              |          |

- Codes are matched **longest-first**, so `IS` reads as Instrumental, never as
  Intro + Solo.
- **Index** — `[1-9]\d*` immediately after the code (`V1`), and only for a
  section that allows numbering.
- **Repeat** — `x[1-9]\d*` after the code and index (`V1x2` = play Verse 1
  twice).
- Every token must name a part the document actually **declares as a fence**.
- The same part may not appear **twice in a row** — raise the previous token's
  repeat count instead (`Cx2`, not `CC`).
- A declared section the Structure never names is valid, with no diagnostic.
  The preview leaves it out of the song, with one exception: a `Note`.

### Notes in the Structure, or after it

A `Note` fence can be shown in two places:

- **In the flow.** Name it in the Structure (`IV1CN1V2CO`). It is a step of
  the song like any section: it renders in that place with its flow index, and
  it takes that place in the plain text and in a slide deck.
- **After the song.** Leave it out of the Structure. The preview then lists it
  below the song's sections, in the order the notes are written, with no flow
  index. It follows the song in the plain text too, and in a slide deck it can
  close the deck. The preview's **Show song notes** setting (on by default)
  and the render option `hideNotes` leave such notes out.

A note named in the Structure never also appears after the song, so it
shows once either way.

### Sheet music is never in the Structure

A `Score` has no code: sheet music is the song written out, not a step of it,
and `Score` in the value is an error. The `Config` field `Score Notation` (§4)
says which scores the song shows, and in which order.

- **The lyric preview** has them between the song's header and its first
  section, each folded behind its title until the reader opens it. Prints,
  images and HTML exports show them open.
- **The plain text and a slide deck of pictures** have them last, after the
  song and its notes. A deck of text boxes has no sheet music.
- **The markdown preview** shows each score where it is written, whatever
  `Score Notation` says.

The preview's **Show sheet music** setting (on by default) and the render option
`hideScores` leave them out.

---

## 6. Diagnostics

Every message the validator can emit, and what triggers it.

A diagnostic that names its fix also carries it as data: `fix: { title,
text }`, meaning *put `text` in place of the diagnostic's range*. The
editor and VS Code offer it as a preferred quick fix (the light bulb,
`Ctrl+.` / `Cmd+.`), withdrawn once the text under it changes; while two or
more apply, the light bulb also offers **Fix all N Open Lyric problems**, and
a `source.fixAll` request (Fix All, a save action) gets that edit as
`source.fixAll.openLyric`. The MCP's `validate_song` returns the fix with each
diagnostic, and its `apply_fixes` applies them all. These carry one:

| Diagnostic | Range | `text` | `title` |
| --- | --- | --- | --- |
| `Unsupported ol part. Did you mean ol:<Header>?` | the header after `ol:` | `<Header>` | `Change to ol:<Header>` |
| `Use ol:Config. Lowercase ol:config is not supported.` | `config` | `Config` | `Change to ol:Config` |
| `Unsupported config field. Did you mean <Field>?` | the field name | `<Field>` — `title` → `Title`, `Strucure` → `Structure` | `Change to <Field>` |
| `Invalid chord annotation. Try [<chord>].` | the bracketed token | `[<chord>]` | `Change to [<chord>]` |
| `Invalid <section> token "<token>". Try <chord>.` | the token | `<chord>` | `Change to <chord>` |
| `Repeat suffix must use exact format (2x).` | the parenthesised token | `(<n>x)` — `(2 X)` → `(2x)` | `Change to (<n>x)` |
| `Key must be one of: …` | from the field's `:` to the end of the line | `: <key>` — `g` → `G`, `f♯m` → `F#m`, `E♭` → `Eb` | `Change to <key>` |
| `Time must be one of: …` | from the field's `:` to the end of the line | `: <time>` — `4 / 4` → `4/4` | `Change to <time>` |
| `Tempo must be a whole number of beats per minute then bpm, such as 76bpm.` | from the field's `:` to the end of the line | `: <n>bpm` — `70 bpm`, `70`, `70BPM` → `70bpm` | `Change to <n>bpm` |
| `Version must be a number or dotted numbers, such as 1 or 2.3.4.` | from the field's `:` to the end of the line | `: <version>` — `v1.2` → `1.2` | `Change to <version>` |
| `Capo must be a fret number from 1 to 11, such as 2.` | from the field's `:` to the end of the line | `: <fret>` — `capo 2`, `2nd fret`, `fret 2` → `2` | `Change to <fret>` |
| `CCLI must be the song number of up to eight digits, such as 7068424.` | from the field's `:` to the end of the line | `: <number>` — `#7068424`, `CCLI 7068424`, `7 068 424` → `7068424` | `Change to <number>` |
| `Duration must be minutes and seconds, such as 4:30.` | from the field's `:` to the end of the line | `: <m:ss>` — `4 : 30`, `4.30`, `4m30s` → `4:30` | `Change to <m:ss>` |
| `Unsupported locale. Use <tag> instead of <typed>.` | the tag | `<tag>` — `km-kh` → `km-KH` | `Change to <tag>` |
| `Score Notation can only list Score sections. Did you mean <score>?` | the entry | `<score>` — `score1` → `Score 1` | `Change to <score>` |
| `One note cannot last <length>. Tie shorter ones together, such as <notes>.` | the note | `<notes>` — `C5` → `C4-C` | `Change to <notes>` |
| `One rest cannot last <length>. Write shorter ones, such as <rests>.` | the rest | `<rests>` — `z5` → `z4z` | `Change to <rests>` |
| `Invisible character U+<code> in a line of music. Remove it.` | the characters | empty | `Remove it` |
| `Unknown character "<character>" in a line of music.` | the character, one of `$ * ; ? @` | empty | `Remove it` |
| `Unknown decoration "<name>".` | the sign, `!name!` | empty; the sign without its blanks where that is one, `! trill !` → `!trill!` | `Remove it`, `Change to !trill!` |
| `Only notes can stand between { and }.` | the character, one of `$ * ; ? @` | empty | `Remove it` |
| `<letter>: lines are not supported in a score.` | the line, for `E:` and `m:` | empty | `Remove it` |
| `A length goes right after its note, such as G2.` | the blank and the length, ` 2` in `C 2` | the length | `Change to 2` |
| `These grace notes are drawn at the first note after the &. Write them there.` | `{ga}&` | `&{ga}` | `Change to &{ga}` |
| `A sign or a text in front of an & is drawn at the first note after it. Write it there.` | `!f!&` | `&!f!` | `Change to &!f!` |
| `Grace notes in front of a hidden rest are not drawn. Write z instead of x.` | `{ga}x8` | `{ga}z8` | `Change to {ga}z8` |

More diagnostics of sheet music carry one, titled the same way: each with a
`fix` in the list of §8.1, which says what is written, and is empty where the
sign goes.

A repeat whose count is itself wrong (`(0x)`, `(02x)`) gets no fix, and
neither does a value with more than one reading: a Key ending in a capital
`M` (`GM` may mean G major or G minor), a Key or Time outside its list
however it is spelled, a Tempo of `0bpm` or with a fraction, a two-digit
Year, a Version that is not dotted numbers once a leading `v` is dropped, a
Capo of `0` or past `11`, a CCLI number of more than eight digits, a Duration
whose seconds pass `59`, a tag outside the locale list. In sheet music, letters
that are no note, a `#`, a `]` or a `}`, a length that stands alone, a `+:` or an
`s:` line, and a sign of several words, `!my sign!`, get none either.

### Fences

| Message                                                                                                                   | Cause                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Use ol:Config. Lowercase ol:config is not supported.`                                                                     | The header spelled in lowercase.                       |
| `Config fences cannot be numbered or suffixed.`                                                                            | `ol:Config 1` or similar.                              |
| `<Header> fences cannot be numbered.`                                                                                      | An index on Intro, Outro, Vamp, Final-Chorus or Config. |
| `Section indexes must start at 1.`                                                                                         | A zero or zero-padded index, e.g. `ol:Verse 01`.       |
| `Unsupported ol part. Use Config, Intro, Instrumental, Interlude, Turnaround, lyric sections, Breakdown, Vamp, Solo, or Score.` | An unknown fence header.                               |
| `Unsupported ol part. Did you mean ol:<Header>?`                                                                           | An unknown header close to a known one: a letter or two off (one for a header of four letters or fewer), or a difference of case, spaces or hyphens only — `ol:Vers 2` → `ol:Verse 2`, `ol:pre chorus 1` → `ol:Pre-Chorus 1`. |
| `Duplicate ol part. <partName> is already declared on line N.`                                                             | The same part name declared twice.                     |
| `Unclosed ol fence.`                                                                                                       | A missing closing ``` line.                            |
| `Missing required ol part. Add ol:Config.`                                                                                 | No Config fence in the document.                       |

### Config

| Message                                                                                                                                        | Cause                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Invalid config entry. Use - Field: value.`                                                                                                     | A `-` line with no `Field:`, such as `- Genre`.        |
| `Unsupported config field. Use …`                                                                                                               | A `- Field: value` entry whose field is not one of §4's and not close to one, such as `- Colour: red`. The message lists them all. |
| `Unsupported config field. Did you mean <Field>?`                                                                                               | An unknown field close to a known one: a letter or two off (one for a name of four letters or fewer), or a difference of case, spaces or hyphens only — `- title:` → `Title`, `- Strucure:` → `Structure`, `- Kye:` → `Key`. Never a field the Config already declares (above or below) or one an earlier misspelt name was pointed at, so applying every fix never makes a duplicate; with no other close field, the message lists every field instead. A misspelt `Title` or `Structure` also leaves `Missing required config fields: …` until it is fixed. |
| `Config continuation lines must follow a Description, Attachments, or Strumming Patterns entry.`                                                 | A line that is not a `- Field:` entry, indented or not, after a single-line field. |
| `Duplicate config field. <Field> is already declared on line N.`                                                                                | A Config field written twice.                          |
| `<Field> must provide a value on the same line.`                                                                                                | A single-line field left empty, value on the next line. |
| `<Field> must be one of: …`                                                                                                                     | A `Key` or `Time` value outside its enum.              |
| `Tempo must be a whole number of beats per minute then bpm, such as 76bpm.`                                                                     | `70 bpm`, `70`, or `0bpm`.                             |
| `Year must be a four-digit year, such as 2024.`                                                                                                 | `24`, `2023-2024`, or other-script digits.             |
| `Version must be a number or dotted numbers, such as 1 or 2.3.4.` | `v1.2`, `1.`, `1.02`, or `1.0-beta`. |
| `Capo must be a fret number from 1 to 11, such as 2.` | `0`, `12`, `capo 2`, or `2nd fret`. |
| `CCLI must be the song number of up to eight digits, such as 7068424.` | `#7068424`, `CCLI 7068424`, or nine digits. |
| `Duration must be minutes and seconds, such as 4:30.` | `4 min`, `270`, `4:75`, or `4m30s`. |
| `Missing required config fields: …`                                                                                                             | `Title` or `Structure` is absent.            |
| `Locales must be a comma-separated list of locales with no empty entry.`                                                                        | A trailing comma or an empty slot.                     |
| `Duplicate locale. <tag> is already listed.`                                                                                                    | The same locale tag listed twice.                      |
| `Unsupported locale. Use <tag> instead of <typed>.`                                                                                             | A listed tag in another case, such as `en-us`.         |
| `Unsupported locale. <typed> is not a supported locale such as en-US or km-KH.`                                                                 | A tag outside the closed set.                          |
| `Score Notation must be a comma-separated list of scores with no empty entry.`                                                                  | A trailing comma or an empty slot.                     |
| `Score Notation references undeclared ol part. <score> is not declared.`                                                                        | A score with no matching fence. Every such entry is marked, each at its own place. |
| `Score Notation can only list Score sections. Did you mean <score>?`                                                                            | An entry close to a score of the song that the list does not have yet, such as `score1`. |
| `Score Notation can only list Score sections, such as Score 1.`                                                                                 | Any other entry, a section that is no score (`Chorus`) included. |
| `Duplicate score. <score> is already listed.`                                                                                                   | The same score listed twice.                           |
| `Attachments must use a protocol-based URL such as http://, https://, file:///, ftp://, ftps://, or a Markdown link whose target is such a URL. Spaces inside the URL are allowed.` | An `Attachments` value that is neither a `scheme://` URL nor a Markdown link to one, such as `demo.mp3`. |
| `Attachments continuation lines must start with spaces or tabs and contain a protocol-based URL such as http://, https://, file:///, ftp://, ftps://, or a Markdown link that points to one. Spaces inside the URL are allowed.` | A line under `Attachments` that is not indented, or holds no such URL. |
| `Strumming Patterns must use only d, D, v, V, u, U, ^, x, X, 1, *, +, -, _, ., 0, bar separators (\|), and spaces or tabs.`                      | Any other character inside a pattern.                  |
| `Strumming Patterns continuation lines must start with spaces or tabs and use only d, D, v, V, u, U, ^, x, X, 1, *, +, -, _, ., 0, bar separators (\|), and spaces or tabs.` | A line under `Strumming Patterns` that is not indented, or holds any other character. |

### Structure

| Message                                                                                              | Cause                                     |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `Structure must use compact codes like IV1x2CV1V2CO.`                                                 | Whitespace inside the value.              |
| `Unknown structure code. Use …`                                                                       | A letter that is not a structure code.    |
| `<Header> cannot be numbered in Structure.`                                                           | An index on an unnumbered section's code. |
| `Repeat suffix must use compact format x2.`                                                           | `x` written without a count.              |
| `Repeat counts must start at 1.`                                                                      | `x0` or `x02`.                            |
| `Structure cannot place <part> twice in a row. Increase the previous token's repeat count instead.`    | `CC` instead of `Cx2`.                    |
| `Structure references undeclared ol part. <part> is not declared.`                                    | A token with no matching fence. Every such token is marked, each at its own place. |
| `Score cannot be used in Structure. Sheet music is not a step of the song.`                          | `Score` or `Score 1` in the value.        |

### Section bodies

| Message                                                             | Cause                                                                          |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `Unclosed chord annotation.`                                         | A `[` with no `]` on the same line.                                            |
| `Invalid chord annotation.`                                          | A bracketed token that is not a chord symbol and is not close to one, such as `[Hmm]`. |
| `Invalid chord annotation. Try [<chord>].`                           | A bracketed token close to a chord symbol; the suggestion is that chord.       |
| `Unexpected closing bracket in lyric line.`                          | A `]` with no opening `[`.                                                     |
| `Invalid <section> token "<token>". Try <chord>.`                    | A progression word that is nearly a chord: bracketed (`[G]` → `G`), lowercase (`em` → `Em`), or German B (`Hm` → `Bm`). |
| `Invalid <section> token "<token>". Use chords, \| bars and (2x) repeats.` | Any other word in a progression that is neither a chord, a bar token, nor a repeat. |
| `Invalid <section> directive. Expected {c: Piano + Pads }.`          | A malformed `{ … }` opening an Instrumental / Interlude body.                  |
| `Invalid <section> directive. Expected {p: #3} or {c: Piano + Pads }.` | A malformed directive on a mixed-section progression line.                    |
| `Repeat suffix must use exact format (2x).`                          | A repeat-looking token such as `(2 x)` or `(2X)`.                              |
| `Unclosed repeat suffix.`                                            | A `(` with no `)` in a progression.                                            |

### Sheet music

| Message | Cause |
| ------- | ----- |
| `This line is not music. Start a line of words with w:.` | A line of words without its `w:`. |
| `"<text>" is not a note. Chord symbols go in quotes, such as "Am"; a line of words starts with w:.` | Letters that are no notation in a line of music, such as a bare `Dm7`. |
| `A chord symbol needs a closing quote, such as "Am".` | A `"` with no partner on its line. |
| `A % in a text needs a backslash in front of it: \%.` | A `%` between quotes, which would begin a comment. |
| `A length goes right after its note, such as G2.` | A number or `/` on its own, as in `G 2`. |
| `This <bracket> closes nothing.` | A `]` or `}` with nothing open. |
| `Unknown character "<character>" in a line of music.` | Any other character ABC has no use for. |
| `Invisible character U+<code> in a line of music. Remove it.` | A zero-width character among the notes. It is fine in a `w:` line. |
| `Unknown decoration "<name>".` | A `!name!` that is not one of §8.1's `score.decorations`. |
| `Nothing is drawn for <sign>. Write <other> instead.` | A `!name!` of ABC that leaves no trace on the staff, such as `!trem1!`, with one that does the same: `score.decorations.undrawn` in §8.1. |
| `Nothing is drawn for <sign>.` | The same where there is nothing to write for it, such as `!courtesy!`. |
| `Signs go in front of their notes, such as !f!C. A line of them is drawn as words.` | An `s:` line. |
| `Notes struck together need a closing bracket, such as [CEG].` | A `[` with no `]`. |
| `There is no note between these brackets.` | Brackets with nothing in them, `[]`. |
| `A bracket has its first note right after it, such as [CEG].` | A blank behind the `[`. |
| `Between brackets, one sign can stand in front of a note, such as [!1!C!3!E]. Write any other in front of the bracket.` | Two signs at one note of a group, `[!1!!accent!CE]`. |
| `Grace notes need a closing brace, such as {ga}.` | A `{` with no `}`. |
| `Only notes can stand between { and }.` | Anything else among the grace notes. |
| `Only notes can stand between { and }. Write <mark> in front of them.` | A sign §8.1 lists, or a text, among the grace notes, such as `{g!trill!a}`. |
| `There is no grace note between these braces.` | Braces with nothing in them, `{}`. |
| `Only the last of these grace notes are drawn. Write them together, such as {ga}.` | Two groups in front of one note, `{g}{a}C`. |
| `The stroke through grace notes goes right in front of the first of them, such as {/ga}.` | A `/` with a blank after it, or with no grace note after it. |
| `The stroke through grace notes goes in front of a slur, such as {/(ga)}.` | `{(/ga)}`. |
| `These grace notes are drawn at the first note after the &. Write them there.` | Grace notes in front of an `&`, as in `C8 {ga}& E8`. |
| `A sign or a text in front of an & is drawn at the first note after it. Write it there.` | A decoration, a chord symbol or a text in front of an `&`, as in `C8 !f!& E8`. |
| `Grace notes in front of a hidden rest are not drawn. Write z instead of x.` | Grace notes in front of an `x`, as in `{ga}x8`. |
| `A tie goes between two grace notes, such as {g-g}.` | A `-` at either end of the grace notes. |
| `A slur or a tie between grace notes cannot be dotted.` | `{.(ga)}`. |
| `A grace note cannot last 0.` | `{g0}`. |
| `Grace notes are always beamed together. Take the backquote out.` | A backquote between the braces. |
| `Write a tuplet as (3, (3:2 or (3:2:4.` | A tuplet with a number missing, such as `(3:`. |
| `A tuplet cannot start inside another one.` | A `(3` before the last one has its notes. |
| `A slur ends right after a note, such as (AB).` | A `)` with no note in front of it. |
| `A slur goes from one note to a later one, such as (CDE). Write its other end, or take this one out.` | A `(` or `)` without its other half, or a slur over one note. |
| `<sign> needs its other half, on another note.` | One end of a hairpin or a glissando, such as `!<(!` without `!<)!`, or with the other one in another part of the bar, across the `&`. |
| `A tie goes right after a note, such as A2-A.` | A `-` with no note in front of it. |
| `A dotted tie goes between two single notes, with nothing else there, such as A.-A.` | A `.-` beside notes struck together, or with a sign after it. |
| `<sign> goes between two notes, such as A<sign>B.` | A `>` or `<` with no note in front of it. |
| `No note follows <mark>, so it is not drawn.` | A chord symbol, text or decoration at the end of a line. |
| `No note follows these grace notes, so they are not drawn.` | Grace notes at the end of a line. |
| `<field> cannot come between <mark> and its note. Move it in front.` | A field behind a chord symbol, a text, a sign, grace notes, a tuplet's number or an opening `(`, as in `"Am"[K:G]A`. The range covers both. |
| `[<letter>:] cannot stand inside a line of music. Give it a line of its own.` | A field that needs its own line, such as `[w:la]`. |
| `<letter>: lines are not supported in a score.` | An `E:`, `m:` or `+:` line. |
| `K: must be a key, such as G, F#m or D dorian.` | A `K:` value that names no key or clef. |
| `M: must be a time signature, such as 6/8, C or none.` | An `M:` value that is no time signature. |
| `L: must be a note length, such as 1/8.` | An `L:` value that is no fraction. |
| `Q: must be a tempo, such as 1/4=90.` | A `Q:` value that is no tempo: words without quotes, or a note without its number. |
| `V: must name a voice, such as V:1 or V:RH.` | An empty `V:`. |
| `Voice <name> is not in %%score. Use <names>, or add it there.` | A voice the `%%score` line leaves out, so it would not be drawn. |
| `This is not the name of a voice.` | Something in a `%%score` line that no voice can be called. |
| `This voice is named in the line already.` | A voice twice in one `%%score` line. |
| `This group is not closed.` | A `(`, `[` or `{` of a `%%score` line with no partner. |
| `This sign closes a group that was not opened.` | A `)`, `]` or `}` of a `%%score` line with no partner. |
| `A group cannot stand inside a group of the same sign.` | `%%score {{1 2} 3}`. |
| `A score holds one tune. Put the next one in an ol:Score of its own.` | A second `X:` line, or one below the music. |
| `One note cannot last <length>. Tie shorter ones together, such as <notes>.` | A length no single note has, such as `C5` in eighths. The longest is a double whole note, with up to three dots. |
| `One note cannot last <length>. Tie shorter ones together.` | The same beside a `>` or `<`, for notes struck together that have lengths of their own, or for a number that would take more than eight notes, such as `C1000`. |
| `One rest cannot last <length>. Write shorter ones, such as <rests>.` | A length no single rest has. The longest is a whole rest, with dots; a rest of whole bars is a `Z`. |
| `One rest cannot last <length>. Write shorter ones.` | The same beside a `>` or `<`, or for a number that would take more than eight rests, such as `z1000`. |
| `One <kind> cannot last <length>. Write a tuplet, such as (3CDE.` | A note or rest of a length only a tuplet gives, such as `C/3`. |
| `One <kind> cannot last <length>. The shortest there is lasts 1/64.` | A note or rest shorter than a 64th. |
| `This rest takes whole bars. Write a bar line between it and what stands next to it.` | A `Z` with a note or another rest in its bar. |
| `This bar is <length> too long for <time> time.` | Notes that last longer than the time signature allows. |
| `This bar is <length> too short for <time> time.` | Notes that do not fill the bar, where a bar has to be full (§2). |
| `This part is <length> too short for its bar.` | A part that ends before the longest one of its bar does, `C8 & E4`. It is drawn and played as if rests filled it. |
| `<field> is neither drawn nor played in a second part. Write it in the first part of the bar.` | A label, a key, a time or a tempo behind an `&`, such as `C8 & E4 [K:G] F4`. A clef can stand there. |
| `The lines of the voices do not match. Begin a new line at the same bar in every voice.` | One voice begins a new line of music where another goes on. They are drawn and played bar beside bar all the same. |
| `<tuplet> takes the time of two notes here. For the time of three, write <tuplet>.` | A plain `(5`, `(7` or `(9` in 6/8, 9/8 or 12/8, where the bar is too short for just that reason. |
| `"<word>" has no note above it.` | One word, or the last syllables of one, more than the line above has notes. |
| `"<words>" have no notes above them.` | Several words more than the line above has notes. More than six syllables end with `…`. |
| `Words need a line of music above them.` | A `w:` line before any music. |

---

## 7. Complete example

````text
```ol:Config
- Title: Quiet River at Dawn
- Subtitle: A Soft 4/4 Prayer
- Description:
	A gentle worship draft for acoustic teams.
- Artist: Open Lyric Team
- Lyricist: Open Lyric Team
- Copyright: 2026 Open Lyric
- Locales: en-US
- Key: G
- Capo: 2
- Tempo: 68bpm
- Time: 4/4
- Duration: 3:45
- Theme: Quiet trust
- Structure: IV1PCXV2CO
- Score Notation: Score 1
- Genre: Worship
- Style: Acoustic
- Keywords: trust, morning, worship
- Scripture: Psalm 46:10
- Year: 2026
- Melody: Original tune
- Album: Morning Songs
- Version: 1.0
- Attachments: https://example.com/audio/quiet-river-demo.mp3
- Strumming Patterns:
	// Slow rolling pulse
	d--u-- | d-u---
```

```ol:Intro
// Count the band in on bar 2
{p: #1} | G | D/F# | Em7 | Cadd9 | (2x)
```

```ol:Verse 1
Morning breaks with mercy on the water
Every breath reminds me You are near
```

```ol:Pre-Chorus
[Em7]When the waters rise, [D]You remain
[Cadd9]Steady as the promise [D]of Your name
```

```ol:Chorus
|[G]Carry me gently, carry me kindly
|[D/F#]Hold me in peace when the night feels long
```

```ol:Post-Chorus
|[Em7]River of peace, keep carrying me
```

```ol:Verse 2
Every hidden worry meets Your silence
```

```ol:Outro
Still You are near, still You are near
```

```ol:Score 1
// The chorus
L:1/8
"G"B2 AG B3 G | B2 AG d3 B | "D/F#"A2 GF A2 Bc | d2 A2 A4 |]
w: Car-ry me gent-ly, car-ry me kind-ly. Hold me in peace when the night feels long.
```
````

---

## 8. Machine-readable schema

Two JSON documents. The **grammar** describes the notation itself — every fence,
pattern, enum and diagnostic, as data. The **song schema** is a strict JSON
Schema (draft 2020-12) for a song held as a structured object, for generating or
validating a song before serializing it to notation.

### 8.1 Grammar

````json
{
  "name": "open-lyric-notation",
  "title": "Open Lyric notation grammar",
  "summary": "Every fence, pattern, enum and diagnostic of the Open Lyric notation, as data. Regex values are JavaScript regular-expression sources.",
  "document": {
    "fileForm": "A Markdown document. Anything outside an ol: fence is ordinary Markdown and is not validated as notation.",
    "fenceOpen": {
      "pattern": "^\\s*```ol:(.*)$",
      "note": "The capture is the fence info: a header, optionally followed by a space and a 1-based index."
    },
    "fenceClose": { "pattern": "^\\s*```\\s*$" },
    "headerInfo": {
      "unnumbered": "^<Header>$",
      "numbered": "^<Header>(?:\\s+([1-9]\\d*))?$",
      "note": "Header spelling is case-sensitive and exact. ol:config is rejected; use ol:Config."
    },
    "partName": "The fence identity used by Structure and by duplicate checks: the header, plus ' ' + index when numbered (e.g. 'Verse 2').",
    "commentLine": {
      "pattern": "^\\s*//",
      "note": "Valid inside every fence. Ignored by validation; shown in the preview unless comments are turned off. Config comments always stay hidden."
    },
    "required": ["Config"],
    "duplicates": "Each part name may be declared once per document."
  },
  "fences": [
    { "header": "Config", "className": "OLConfig", "kind": "config", "allowsNumbering": false, "required": true, "structureCode": null, "bodyRule": "config" },
    { "header": "Intro", "className": "OLIntro", "kind": "intro", "allowsNumbering": false, "required": false, "structureCode": "I", "bodyRule": "mixed" },
    { "header": "Final-Chorus", "className": "OLFinalChorus", "kind": "lyric", "allowsNumbering": false, "required": false, "structureCode": "F", "bodyRule": "lyric" },
    { "header": "Pre-Chorus", "className": "OLPreChorus", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "P", "bodyRule": "lyric" },
    { "header": "Post-Chorus", "className": "OLPostChorus", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "X", "bodyRule": "lyric" },
    { "header": "Refrain", "className": "OLRefrain", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "R", "bodyRule": "lyric" },
    { "header": "Bridge", "className": "OLBridge", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "B", "bodyRule": "lyric" },
    { "header": "Chorus", "className": "OLChorus", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "C", "bodyRule": "lyric" },
    { "header": "Verse", "className": "OLVerse", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "V", "bodyRule": "lyric" },
    { "header": "Note", "className": "OLNote", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "N", "bodyRule": "lyric" },
    { "header": "Tag", "className": "OLTag", "kind": "lyric", "allowsNumbering": true, "required": false, "structureCode": "T", "bodyRule": "lyric" },
    { "header": "Turnaround", "className": "OLTurnaround", "kind": "turnaround", "allowsNumbering": true, "required": false, "structureCode": "TU", "bodyRule": "mixed" },
    { "header": "Outro", "className": "OLOutro", "kind": "outro", "allowsNumbering": false, "required": false, "structureCode": "O", "bodyRule": "mixed" },
    { "header": "Instrumental", "className": "OLInstrumental", "kind": "instrumental", "allowsNumbering": true, "required": false, "structureCode": "IS", "bodyRule": "progression" },
    { "header": "Interlude", "className": "OLInterlude", "kind": "instrumental", "allowsNumbering": true, "required": false, "structureCode": "L", "bodyRule": "progression" },
    { "header": "Breakdown", "className": "OLBreakdown", "kind": "freeText", "allowsNumbering": true, "required": false, "structureCode": "D", "bodyRule": "freeText" },
    { "header": "Vamp", "className": "OLVamp", "kind": "freeText", "allowsNumbering": false, "required": false, "structureCode": "A", "bodyRule": "freeText" },
    { "header": "Solo", "className": "OLSolo", "kind": "freeText", "allowsNumbering": true, "required": false, "structureCode": "S", "bodyRule": "freeText" },
    { "header": "Score", "className": "OLScore", "kind": "score", "allowsNumbering": true, "required": false, "structureCode": null, "bodyRule": "score" }
  ],
  "bodyRules": {
    "config": {
      "appliesTo": ["Config"],
      "description": "Field lines of the form '- Field: value'. Indented continuation lines are allowed only under Description, Attachments and Strumming Patterns.",
      "entryPattern": "^\\s*-\\s*(<known field>)\\s*:(.*)$"
    },
    "lyric": {
      "appliesTo": ["Verse", "Chorus", "Pre-Chorus", "Post-Chorus", "Bridge", "Refrain", "Tag", "Note", "Final-Chorus"],
      "description": "Free lyric text. Only two checks: every '[' must open a valid chord annotation and close on the same line, and a bare ']' is an error. Leading and interior '|' bar markers are allowed. An indented line under a lyric line reads as its translation line."
    },
    "progression": {
      "appliesTo": ["Instrumental", "Interlude"],
      "description": "The whole body is joined into one chord progression. It may open with a single {c: ...} cue; everything after that must be bar tokens, chord symbols and (Nx) repeat suffixes. No lyric text."
    },
    "mixed": {
      "appliesTo": ["Intro", "Outro", "Turnaround"],
      "description": "Each line is classified on its own. A line reads as a progression when it contains a '|' AND at least one whole-token chord symbol, or when it starts with '{p:' or '{c:'; every other line reads as a lyric line.",
      "caution": "A lyric line that uses '|' separators and also contains a standalone chord-looking word (e.g. '| Hello | D |') is classified as a progression and its words are flagged as invalid tokens. Attach chords as [D] annotations instead."
    },
    "freeText": {
      "appliesTo": ["Breakdown", "Vamp", "Solo"],
      "description": "Not validated. Spoken cues, ad-lib directions, arrangement notes."
    },
    "score": {
      "appliesTo": ["Score"],
      "description": "Sheet music: one tune in ABC notation. Key, time and tempo come from the Config unless K:, M: or Q: lines set them. Chord symbols are quoted, as \"Am\"; [G] is a note. Words go in w: lines. Every bar must fill its time signature, but for a pickup and bars beside a repeat sign, and every word needs a note. Never part of Structure."
    }
  },
  "score": {
    "notation": "ABC 2.1",
    "reference": "https://abcnotation.com/wiki/abc:standard:v2.1",
    "fromConfig": { "K": "Key", "M": "Time", "Q": "Tempo" },
    "defaultNoteLength": "L: is 1/8 unless set, or 1/16 where the time above the music is shorter than 3/4.",
    "tempo": "Config Tempo counts the lower number of the time: 70bpm in 6/8 is Q:1/8=70.",
    "lineFields": ["A", "B", "C", "D", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Z", "r", "s", "w"],
    "inlineFields": ["I", "K", "L", "M", "P", "Q", "V", "r"],
    "words": {
      "-": "splits a word over two notes",
      "_": "holds the word for one more note",
      "*": "leaves a note without a word",
      "~": "keeps two words on one note",
      "|": "moves on to the next bar",
      "\\": "at the end of the line, joins the next w: line to it"
    },
    "decorations": {
      "form": "!name! before a note",
      "shorthand": [".", "~", "u", "v", "H", "J", "L", "M", "O", "P", "R", "S", "T", "t"],
      "names": [
        "trill", "trillh", "lowermordent", "uppermordent", "mordent", "pralltriller", "accent",
        "fermata", "invertedfermata", "tenuto", "0", "1", "2", "3", "4", "5", "+", "wedge", "open",
        "thumb", "snap", "turn", "roll", "breath", "shortphrase", "mediumphrase", "longphrase",
        "segno", "coda", "D.S.", "D.C.", "fine", "beambr1", "beambr2", "slide", "marcato", "upbow",
        "downbow", "/", "//", "///", "////", "trem1", "trem2", "trem3", "trem4", "turnx",
        "invertedturn", "invertedturnx", "trill(", "trill)", "arpeggio", "xstem", "mark",
        "umarcato", "style=normal", "style=harmonic", "style=rhythm", "style=x", "style=triangle",
        "D.C.alcoda", "D.C.alfine", "D.S.alcoda", "D.S.alfine", "dacapo", "dacoda", "editorial",
        "courtesy", "p", "pp", "f", "ff", "mf", "mp", "ppp", "pppp", "fff", "ffff", "sfz",
        "crescendo(", "crescendo)", "diminuendo(", "diminuendo)", "glissando(", "glissando)", "~(",
        "~)", "<", ">", "tr", "plus", "emphasis", "^", "<(", "<)", ">(", ">)"
      ],
      "undrawn": [
        "trem1", "trem2", "trem3", "trem4", "turnx", "invertedturn", "invertedturnx", "trill(",
        "trill)", "xstem", "editorial", "courtesy"
      ]
    }
  },
  "inline": {
    "chordSymbol": {
      "source": "[A-G](?:#|b)?(?:(?:maj|min|m|dim|aug)(?:2|4|5|6|7|9|11|13)?|sus(?:2|4)?|(?:add|no|omit)(?:2|4|5|6|7|9|11|13)|(?:2|4|5|6|7|9|11|13))?(?:\\/[A-G](?:#|b)?)?",
      "parts": {
        "root": "[A-G] with an optional # or b.",
        "decoration": "At most ONE of: a quality (maj, min, m, dim, aug) with an optional extension; sus / sus2 / sus4; add|no|omit + extension; or a bare extension.",
        "extensions": ["2", "4", "5", "6", "7", "9", "11", "13"],
        "slashBass": "Optional /<root>, e.g. D/F#."
      },
      "valid": ["C", "Am", "Bm7", "Em7", "Cadd9", "Gsus4", "Cmaj7", "D/F#", "F#m", "Bb", "Ebm", "A/C#"],
      "invalid": [
        "C7sus4 - only one decoration group is allowed",
        "Cm7b5 - no altered-fifth suffix",
        "H - the root must be A-G",
        "Gadd - add/no/omit require an extension"
      ]
    },
    "chordAnnotation": {
      "pattern": "^\\[<chordSymbol>\\]$",
      "usage": "Inline in a lyric line, immediately before the syllable the chord lands on."
    },
    "barTokens": ["||:", "|:", ":||", ":|", "|"],
    "repeatSuffix": {
      "pattern": "^\\([1-9]\\d*x\\)",
      "examples": ["(2x)", "(4x)", "(12x)"],
      "rejected": ["(02x)", "( 2x)", "(2x )", "(x2)", "(2X)"],
      "scope": "Progression lines only. Inside a Structure value the compact form x2 is used instead."
    },
    "directives": {
      "strummingPattern": {
        "pattern": "^\\{p:\\s*#[1-9]\\d*\\s*\\}",
        "example": "{p: #2}",
        "meaning": "Play this section with the Nth pattern from the Config Strumming Patterns list (1-based, in listed order).",
        "allowedIn": ["Intro", "Outro", "Turnaround"]
      },
      "cue": {
        "pattern": "^\\{c:\\s*[A-Za-z0-9 +\\-\\/#]+\\s*\\}",
        "example": "{c: Piano + Pads }",
        "meaning": "An arrangement cue for the section.",
        "allowedIn": ["Intro", "Outro", "Turnaround", "Instrumental", "Interlude"],
        "characterSet": "Letters, digits, space, +, -, / and # only."
      },
      "position": "A directive must be the first token of its line (mixed sections) or of the body (Instrumental / Interlude)."
    },
    "markdown": {
      "supported": ["**bold**", "*italic*", "<font color=\"#0f766e\">colored</font>"],
      "note": "Inline Markdown renders inside fence bodies and does not interfere with chord alignment."
    },
    "translationLine": {
      "form": "An indented line directly under a lyric line.",
      "note": "Renders paired with the line above it, and may omit chord annotations."
    }
  },
  "config": {
    "fields": ["Title", "Subtitle", "Description", "Artist", "Lyricist", "Composer", "Translator", "Copyright", "Publisher", "CCLI", "Locales", "Key", "Capo", "Tempo", "Time", "Duration", "Theme", "Structure", "Score Notation", "Genre", "Style", "Keywords", "Scripture", "Year", "Melody", "Album", "Songbook", "Version", "Attachments", "Strumming Patterns"],
    "required": ["Title", "Structure"],
    "multiline": ["Description", "Attachments", "Strumming Patterns"],
    "aliases": { "Strumming Pattern": "Strumming Patterns" },
    "enums": {
      "Key": ["C", "Db", "D", "Eb", "E", "F", "F#", "Gb", "G", "Ab", "A", "Bb", "B", "Am", "Bbm", "Bm", "Cm", "C#m", "Dm", "D#m", "Ebm", "Em", "Fm", "F#m", "Gm", "G#m"],
      "Time": ["4/4", "2/2", "2/4", "3/4", "3/8", "6/8", "9/8", "12/8"]
    },
    "patterns": { "Tempo": "^[1-9]\\d*bpm$", "Year": "^[1-9]\\d{3}$", "Version": "^(?:0|[1-9]\\d*)(?:\\.(?:0|[1-9]\\d*))*$", "Capo": "^(?:[1-9]|1[01])$", "CCLI": "^[1-9]\\d{0,7}$", "Duration": "^\\d{1,2}:[0-5]\\d$" },
    "locales": {
      "separator": ",",
      "caseInsensitiveMatch": false,
      "duplicatesRejected": true,
      "note": "A closed value set - the Windows LCID tag list, written as listed. A tag outside it is an error, and so is a listed tag in another case (en-us for en-US): its message names the listed form.",
      "values": [
        "arc", "af-ZA", "am-ET", "ar-AE", "ar-BH", "ar-DZ", "ar-EG", "ar-IQ",
        "ar-JO", "ar-KW", "ar-LB", "ar-LY", "ar-MA", "arn-CL", "ar-OM", "ar-QA",
        "ar-SA", "ar-SD", "ar-SY", "ar-TN", "ar-YE", "as-IN", "az-az", "az-Cyrl-AZ",
        "az-Latn-AZ", "ba-RU", "be-BY", "bg-BG", "bn-BD", "bn-IN", "bo-CN", "br-FR",
        "bs-Cyrl-BA", "bs-Latn-BA", "ca-ES", "co-FR", "cs-CZ", "cy-GB", "da-DK", "de-AT",
        "de-CH", "de-DE", "de-LI", "de-LU", "dsb-DE", "dv-MV", "el-CY", "el-GR",
        "en-029", "en-AU", "en-BZ", "en-CA", "en-cb", "en-GB", "en-IE", "en-IN",
        "en-JM", "en-MT", "en-MY", "en-NZ", "en-PH", "en-SG", "en-TT", "en-US",
        "en-ZA", "en-ZW", "es-AR", "es-BO", "es-CL", "es-CO", "es-CR", "es-DO",
        "es-EC", "es-ES", "es-GT", "es-HN", "es-MX", "es-NI", "es-PA", "es-PE",
        "es-PR", "es-PY", "es-SV", "es-US", "es-UY", "es-VE", "et-EE", "eu-ES",
        "fa-IR", "fi-FI", "fil-PH", "fo-FO", "fr-BE", "fr-CA", "fr-CH", "fr-FR",
        "fr-LU", "fr-MC", "fy-NL", "ga-IE", "gd-GB", "gd-ie", "gl-ES", "gsw-FR",
        "gu-IN", "ha-Latn-NG", "he-IL", "hi-IN", "hr-BA", "hr-HR", "hsb-DE", "hu-HU",
        "hy-AM", "id-ID", "ig-NG", "ii-CN", "in-ID", "is-IS", "it-CH", "it-IT",
        "iu-Cans-CA", "iu-Latn-CA", "iw-IL", "ja-JP", "ka-GE", "kk-KZ", "kl-GL", "km-KH",
        "kn-IN", "kok-IN", "ko-KR", "ky-KG", "lb-LU", "lo-LA", "lt-LT", "lv-LV",
        "mi-NZ", "mk-MK", "ml-IN", "mn-MN", "mn-Mong-CN", "moh-CA", "mr-IN", "ms-BN",
        "ms-MY", "mt-MT", "nb-NO", "ne-NP", "nl-BE", "nl-NL", "nn-NO", "no-no",
        "nso-ZA", "oc-FR", "or-IN", "pa-IN", "pl-PL", "prs-AF", "ps-AF", "pt-BR",
        "pt-PT", "qut-GT", "quz-BO", "quz-EC", "quz-PE", "rm-CH", "ro-mo", "ro-RO",
        "ru-mo", "ru-RU", "rw-RW", "sah-RU", "sa-IN", "se-FI", "se-NO", "se-SE",
        "si-LK", "sk-SK", "sl-SI", "sma-NO", "sma-SE", "smj-NO", "smj-SE", "smn-FI",
        "sms-FI", "sq-AL", "sr-BA", "sr-CS", "sr-Cyrl-BA", "sr-Cyrl-CS", "sr-Cyrl-ME", "sr-Cyrl-RS",
        "sr-Latn-BA", "sr-Latn-CS", "sr-Latn-ME", "sr-Latn-RS", "sr-ME", "sr-RS", "sr-sp", "sv-FI",
        "sv-SE", "sw-KE", "syr-SY", "ta-IN", "te-IN", "tg-Cyrl-TJ", "th-TH", "tk-TM",
        "tlh-QS", "tn-ZA", "tr-TR", "tt-RU", "tzm-Latn-DZ", "ug-CN", "uk-UA", "ur-PK",
        "uz-Cyrl-UZ", "uz-Latn-UZ", "uz-uz", "vi-VN", "wo-SN", "xh-ZA", "yo-NG", "zh-CN",
        "zh-HK", "zh-MO", "zh-SG", "zh-TW", "zu-ZA"
      ]
    },
    "scoreNotation": {
      "separator": ",",
      "duplicatesRejected": true,
      "example": "Score 1, Score 2",
      "note": "The Score sections the song shows, in that order; each must be declared. Without the field it shows none."
    },
    "attachments": {
      "valueForms": ["<scheme>://<url>", "[label](<scheme>://<url>)"],
      "pattern": "^(?:(?:[A-Za-z][A-Za-z0-9+.-]*:\\/\\/\\S[^\\r\\n]*)|\\[[^\\]\\r\\n]+\\]\\((?:[A-Za-z][A-Za-z0-9+.-]*:\\/\\/\\S[^\\r\\n)]*)\\))$",
      "detectedTypes": ["youtube", "audio", "video", "pdf", "image", "other"],
      "note": "One attachment per line; further attachments go on indented continuation lines."
    },
    "strummingPatterns": {
      "stepCharacters": ["d", "D", "v", "V", "u", "U", "^", "x", "X", "1", "*", "+", "-", "_", ".", "0"],
      "separators": ["|", " ", "\t"],
      "example": "d--u-- | d-u---",
      "note": "One pattern per indented line under the field. A // comment line above a pattern becomes its label in the preview. Patterns are numbered from 1 in listed order and referenced by {p: #N}."
    }
  },
  "structure": {
    "purpose": "The Config Structure field is the performance order of the song, written as one compact token string.",
    "syntaxExample": "IV1x2CV1V2CO",
    "codes": [
      { "code": "I", "header": "Intro", "allowsNumbering": false },
      { "code": "V", "header": "Verse", "allowsNumbering": true },
      { "code": "N", "header": "Note", "allowsNumbering": true },
      { "code": "P", "header": "Pre-Chorus", "allowsNumbering": true },
      { "code": "C", "header": "Chorus", "allowsNumbering": true },
      { "code": "X", "header": "Post-Chorus", "allowsNumbering": true },
      { "code": "F", "header": "Final-Chorus", "allowsNumbering": false },
      { "code": "B", "header": "Bridge", "allowsNumbering": true },
      { "code": "IS", "header": "Instrumental", "allowsNumbering": true },
      { "code": "L", "header": "Interlude", "allowsNumbering": true },
      { "code": "D", "header": "Breakdown", "allowsNumbering": true },
      { "code": "R", "header": "Refrain", "allowsNumbering": true },
      { "code": "T", "header": "Tag", "allowsNumbering": true },
      { "code": "TU", "header": "Turnaround", "allowsNumbering": true },
      { "code": "A", "header": "Vamp", "allowsNumbering": false },
      { "code": "S", "header": "Solo", "allowsNumbering": true },
      { "code": "O", "header": "Outro", "allowsNumbering": false }
    ],
    "matching": "Codes are matched longest-first, so IS reads as Instrumental, never Intro + Solo.",
    "index": { "pattern": "[1-9]\\d*", "note": "Written immediately after the code (V1), and only for a section that allows numbering." },
    "repeat": { "pattern": "x[1-9]\\d*", "note": "Written after the code and index (V1x2 = play Verse 1 twice). The order is the reverse of the (2x) used in a progression body." },
    "rules": [
      "No whitespace or separators anywhere in the value.",
      "Every token must name a part the document actually declares as a fence.",
      "A Score has no code and can never be named.",
      "The same part may not appear twice in a row; raise the previous token's repeat count instead."
    ]
  },
  "diagnostics": [
    { "message": "Use ol:Config. Lowercase ol:config is not supported.", "cause": "The header spelled in lowercase.", "fix": "Config" },
    { "message": "Config fences cannot be numbered or suffixed.", "cause": "ol:Config 1 or similar." },
    { "message": "<Header> fences cannot be numbered.", "cause": "An index on Intro, Outro, Vamp, Final-Chorus or Config." },
    { "message": "Section indexes must start at 1.", "cause": "A zero or zero-padded index, e.g. ol:Verse 01." },
    { "message": "Unsupported ol part. Use Config, Intro, Instrumental, Interlude, Turnaround, lyric sections, Breakdown, Vamp, Solo, or Score.", "cause": "An unknown fence header." },
    { "message": "Unsupported ol part. Did you mean ol:<Header>?", "cause": "An unknown header close to a known one (a letter or two off, or only case, spaces or hyphens apart).", "fix": "<Header>" },
    { "message": "Duplicate ol part. <partName> is already declared on line N.", "cause": "The same part name declared twice." },
    { "message": "Unclosed ol fence.", "cause": "A missing closing fence line." },
    { "message": "Missing required ol part. Add ol:Config.", "cause": "No Config fence in the document." },
    { "message": "Invalid config entry. Use - Field: value.", "cause": "A '-' line with no 'Field:', such as '- Genre'." },
    { "message": "Unsupported config field. Use ...", "cause": "A '- Field: value' entry whose field is not a Config field nor close to one, such as '- Colour: red'. The message lists them all." },
    { "message": "Unsupported config field. Did you mean <Field>?", "cause": "An unknown field close to a known one (a letter or two off, or only case, spaces or hyphens apart), such as '- title:' or '- Strucure:'. Never a field the Config already declares, nor one an earlier misspelt name was pointed at.", "fix": "<Field>" },
    { "message": "Config continuation lines must follow a Description, Attachments, or Strumming Patterns entry.", "cause": "A line that is not a '- Field:' entry, indented or not, after a single-line field." },
    { "message": "Duplicate config field. <Field> is already declared on line N.", "cause": "A Config field written twice." },
    { "message": "<Field> must provide a value on the same line.", "cause": "A single-line field left empty with its value on the next line." },
    { "message": "<Field> must be one of: ...", "cause": "A Key or Time value outside its enum.", "fix": ": <value>, when only case, spaces or a sharp/flat sign set it apart from one (not a Key ending in a capital M)" },
    { "message": "Tempo must be a whole number of beats per minute then bpm, such as 76bpm.", "cause": "Tempo written as '70 bpm', '70', or '0bpm'.", "fix": ": <n>bpm, unless the count is 0 or has a fraction" },
    { "message": "Year must be a four-digit year, such as 2024.", "cause": "Year written as '24', '2023-2024', or with other-script digits." },
    { "message": "Version must be a number or dotted numbers, such as 1 or 2.3.4.", "cause": "Version written as 'v1.2', '1.', '1.02', or '1.0-beta'.", "fix": ": <version>, when only a leading v is wrong" },
    { "message": "Capo must be a fret number from 1 to 11, such as 2.", "cause": "Capo written as '0', '12', 'capo 2', or '2nd fret'.", "fix": ": <fret>, when the fret is 1 to 11 and only words around it are wrong" },
    { "message": "CCLI must be the song number of up to eight digits, such as 7068424.", "cause": "CCLI written as '#7068424', 'CCLI 7068424', or with nine digits.", "fix": ": <number>, when only a prefix, spaces or separators are wrong" },
    { "message": "Duration must be minutes and seconds, such as 4:30.", "cause": "Duration written as '4 min', '270', '4:75', or '4m30s'.", "fix": ": <m:ss>, when it reads as minutes then seconds under 60" },
    { "message": "Missing required config fields: ...", "cause": "Title or Structure is absent from Config." },
    { "message": "Locales must be a comma-separated list of locales with no empty entry.", "cause": "A trailing comma or an empty slot." },
    { "message": "Duplicate locale. <tag> is already listed.", "cause": "The same locale tag listed twice." },
    { "message": "Unsupported locale. Use <tag> instead of <typed>.", "cause": "A listed tag in another case, such as en-us.", "fix": "<tag>" },
    { "message": "Unsupported locale. <typed> is not a supported locale such as en-US or km-KH.", "cause": "A tag outside the closed set." },
    { "message": "Score Notation must be a comma-separated list of scores with no empty entry.", "cause": "A trailing comma or an empty slot." },
    { "message": "Score Notation references undeclared ol part. <score> is not declared.", "cause": "A score with no matching fence; every such entry is marked." },
    { "message": "Score Notation can only list Score sections. Did you mean <score>?", "cause": "An entry close to a score of the song that the list does not have yet, such as score1.", "fix": "<score>" },
    { "message": "Score Notation can only list Score sections, such as Score 1.", "cause": "Any other entry, a section that is no score included." },
    { "message": "Duplicate score. <score> is already listed.", "cause": "The same score listed twice." },
    { "message": "Attachments must use a protocol-based URL such as http://, https://, file:///, ftp://, ftps://, or a Markdown link whose target is such a URL. Spaces inside the URL are allowed.", "cause": "An Attachments value that is neither a scheme:// URL nor a Markdown link to one, such as demo.mp3." },
    { "message": "Attachments continuation lines must start with spaces or tabs and contain a protocol-based URL such as http://, https://, file:///, ftp://, ftps://, or a Markdown link that points to one. Spaces inside the URL are allowed.", "cause": "A line under Attachments that is not indented, or holds no such URL." },
    { "message": "Strumming Patterns must use only d, D, v, V, u, U, ^, x, X, 1, *, +, -, _, ., 0, bar separators (|), and spaces or tabs.", "cause": "Any other character inside a pattern." },
    { "message": "Strumming Patterns continuation lines must start with spaces or tabs and use only d, D, v, V, u, U, ^, x, X, 1, *, +, -, _, ., 0, bar separators (|), and spaces or tabs.", "cause": "A line under Strumming Patterns that is not indented, or holds any other character." },
    { "message": "Structure must use compact codes like IV1x2CV1V2CO.", "cause": "Whitespace inside the Structure value." },
    { "message": "Unknown structure code. Use ...", "cause": "A letter that is not a structure code." },
    { "message": "<Header> cannot be numbered in Structure.", "cause": "An index on a code whose section is unnumbered." },
    { "message": "Repeat suffix must use compact format x2.", "cause": "'x' written without a count in Structure." },
    { "message": "Repeat counts must start at 1.", "cause": "x0 or x02 in Structure." },
    { "message": "Structure cannot place <part> twice in a row. Increase the previous token's repeat count instead.", "cause": "CC instead of Cx2." },
    { "message": "Structure references undeclared ol part. <part> is not declared.", "cause": "A Structure token with no matching fence; every such token is marked." },
    { "message": "Score cannot be used in Structure. Sheet music is not a step of the song.", "cause": "'Score' or 'Score 1' in the Structure value." },
    { "message": "Unclosed chord annotation.", "cause": "A '[' with no ']' on the same line." },
    { "message": "Invalid chord annotation.", "cause": "A bracketed token that is not a chord symbol and is not close to one, such as [Hmm]." },
    { "message": "Invalid chord annotation. Try [<chord>].", "cause": "A bracketed token close to a chord symbol; the suggestion is that chord.", "fix": "[<chord>]" },
    { "message": "Unexpected closing bracket in lyric line.", "cause": "A ']' with no opening '['." },
    { "message": "Invalid <section> token \"<token>\". Try <chord>.", "cause": "A progression word that is nearly a chord: bracketed ([G]), lowercase (em) or German B (Hm).", "fix": "<chord>" },
    { "message": "Invalid <section> token \"<token>\". Use chords, | bars and (2x) repeats.", "cause": "Any other word in a progression that is neither a chord, a bar token, nor a repeat suffix." },
    { "message": "Invalid <section> directive. Expected {c: Piano + Pads }.", "cause": "A malformed directive opening an Instrumental / Interlude body." },
    { "message": "Invalid <section> directive. Expected {p: #3} or {c: Piano + Pads }.", "cause": "A malformed directive on a mixed-section progression line." },
    { "message": "Repeat suffix must use exact format (2x).", "cause": "A repeat-looking token such as (2 x) or (2X).", "fix": "(<n>x), unless the count is wrong" },
    { "message": "Unclosed repeat suffix.", "cause": "A '(' with no ')' in a progression." },
    { "message": "This line is not music. Start a line of words with w:.", "cause": "A line of words without its 'w:'." },
    { "message": "\"<text>\" is not a note. Chord symbols go in quotes, such as \"Am\"; a line of words starts with w:.", "cause": "Letters that are no notation in a line of music, such as a bare Dm7." },
    { "message": "A chord symbol needs a closing quote, such as \"Am\".", "cause": "A quote with no partner on its line." },
    { "message": "A % in a text needs a backslash in front of it: \\%.", "cause": "A '%' between quotes, which would begin a comment.", "fix": "the text with \\%" },
    { "message": "A length goes right after its note, such as G2.", "cause": "A number or slash on its own, as in 'G 2'.", "fix": "the length, where only blanks part it from a note without one" },
    { "message": "This <bracket> closes nothing.", "cause": "A ']' or '}' with nothing open." },
    { "message": "Unknown character \"<character>\" in a line of music.", "cause": "Any other character ABC has no use for.", "fix": "empty, for one of $ * ; ? @" },
    { "message": "Invisible character U+<code> in a line of music. Remove it.", "cause": "A zero-width character among the notes. It is fine in a w: line.", "fix": "" },
    { "message": "Unknown decoration \"<name>\".", "cause": "A !name! that is not listed under score.decorations.", "fix": "empty, or the sign without blanks around its name; none for several words" },
    { "message": "Nothing is drawn for <sign>. Write <other> instead.", "cause": "A !name! of ABC that leaves no trace on the staff, such as !trem1!, with one that does the same: see score.decorations.undrawn.", "fix": "<other>" },
    { "message": "Nothing is drawn for <sign>.", "cause": "The same where there is nothing to write for it, such as !courtesy!.", "fix": "" },
    { "message": "Signs go in front of their notes, such as !f!C. A line of them is drawn as words.", "cause": "An s: line." },
    { "message": "Notes struck together need a closing bracket, such as [CEG].", "cause": "A '[' with no ']'." },
    { "message": "There is no note between these brackets.", "cause": "Brackets with nothing in them, '[]'." },
    { "message": "A bracket has its first note right after it, such as [CEG].", "cause": "A blank behind the '['.", "fix": "" },
    { "message": "Between brackets, one sign can stand in front of a note, such as [!1!C!3!E]. Write any other in front of the bracket.", "cause": "Two signs at one note of a group, '[!1!!accent!CE]'." },
    { "message": "Grace notes need a closing brace, such as {ga}.", "cause": "A '{' with no '}'." },
    { "message": "Only notes can stand between { and }.", "cause": "Anything else among the grace notes.", "fix": "empty, for one of $ * ; ? @" },
    { "message": "Only notes can stand between { and }. Write <mark> in front of them.", "cause": "A sign score.decorations lists, or a text, among the grace notes, such as {g!trill!a}." },
    { "message": "There is no grace note between these braces.", "cause": "Braces with nothing in them, '{}'.", "fix": "" },
    { "message": "Only the last of these grace notes are drawn. Write them together, such as {ga}.", "cause": "Two groups in front of one note, '{g}{a}C'.", "fix": "{<notes>}" },
    { "message": "The stroke through grace notes goes right in front of the first of them, such as {/ga}.", "cause": "A '/' with a blank after it, or with no grace note after it.", "fix": "" },
    { "message": "The stroke through grace notes goes in front of a slur, such as {/(ga)}.", "cause": "'{(/ga)}'.", "fix": "/(" },
    { "message": "These grace notes are drawn at the first note after the &. Write them there.", "cause": "Grace notes in front of an '&', as in 'C8 {ga}& E8'.", "fix": "&{<notes>}" },
    { "message": "A sign or a text in front of an & is drawn at the first note after it. Write it there.", "cause": "A decoration, a chord symbol or a text in front of an '&', as in 'C8 !f!& E8'.", "fix": "the '&' and then the sign" },
    { "message": "Grace notes in front of a hidden rest are not drawn. Write z instead of x.", "cause": "Grace notes in front of an 'x', as in '{ga}x8'.", "fix": "{<notes>}z<length>" },
    { "message": "A tie goes between two grace notes, such as {g-g}.", "cause": "A '-' at either end of the grace notes.", "fix": "" },
    { "message": "A slur or a tie between grace notes cannot be dotted.", "cause": "'{.(ga)}'.", "fix": "the sign without its dot" },
    { "message": "A grace note cannot last 0.", "cause": "'{g0}'.", "fix": "the note" },
    { "message": "Grace notes are always beamed together. Take the backquote out.", "cause": "A backquote between the braces.", "fix": "" },
    { "message": "Write a tuplet as (3, (3:2 or (3:2:4.", "cause": "A tuplet with a number missing, such as '(3:'." },
    { "message": "A tuplet cannot start inside another one.", "cause": "A '(3' before the last one has its notes." },
    { "message": "A slur ends right after a note, such as (AB).", "cause": "A ')' with no note in front of it." },
    { "message": "A slur goes from one note to a later one, such as (CDE). Write its other end, or take this one out.", "cause": "A '(' or ')' without its other half, or a slur over one note.", "fix": "" },
    { "message": "<sign> needs its other half, on another note.", "cause": "One end of a hairpin or a glissando, such as !<(! without !<)!, or with the other one in another part of the bar, across the '&'.", "fix": "" },
    { "message": "A tie goes right after a note, such as A2-A.", "cause": "A '-' with no note in front of it." },
    { "message": "A dotted tie goes between two single notes, with nothing else there, such as A.-A.", "cause": "A '.-' beside notes struck together, or with a sign after it.", "fix": "-" },
    { "message": "<sign> goes between two notes, such as A<sign>B.", "cause": "A '>' or '<' with no note in front of it." },
    { "message": "No note follows <mark>, so it is not drawn.", "cause": "A chord symbol, text or decoration at the end of a line." },
    { "message": "No note follows these grace notes, so they are not drawn.", "cause": "Grace notes at the end of a line." },
    { "message": "<field> cannot come between <mark> and its note. Move it in front.", "cause": "A field behind a chord symbol, a text, a sign, grace notes, a tuplet's number or an opening '(', as in '\"Am\"[K:G]A'. The range covers both.", "fix": "<field><mark>" },
    { "message": "[<letter>:] cannot stand inside a line of music. Give it a line of its own.", "cause": "A field that needs its own line, such as [w:la]." },
    { "message": "<letter>: lines are not supported in a score.", "cause": "An E:, m: or +: line.", "fix": "empty, but for a +: line" },
    { "message": "K: must be a key, such as G, F#m or D dorian.", "cause": "A K: value that names no key or clef." },
    { "message": "M: must be a time signature, such as 6/8, C or none.", "cause": "An M: value that is no time signature." },
    { "message": "L: must be a note length, such as 1/8.", "cause": "An L: value that is no fraction." },
    { "message": "Q: must be a tempo, such as 1/4=90.", "cause": "A Q: value that is no tempo: words without quotes, or a note without its number." },
    { "message": "V: must name a voice, such as V:1 or V:RH.", "cause": "An empty V:." },
    { "message": "Voice <name> is not in %%score. Use <names>, or add it there.", "cause": "A voice the %%score line leaves out, so it would not be drawn." },
    { "message": "This is not the name of a voice.", "cause": "Something in a %%score line that no voice can be called." },
    { "message": "This voice is named in the line already.", "cause": "A voice twice in one %%score line.", "fix": "" },
    { "message": "This group is not closed.", "cause": "A '(', '[' or '{' of a %%score line with no partner." },
    { "message": "This sign closes a group that was not opened.", "cause": "A ')', ']' or '}' of a %%score line with no partner.", "fix": "" },
    { "message": "A group cannot stand inside a group of the same sign.", "cause": "'%%score {{1 2} 3}'." },
    { "message": "A score holds one tune. Put the next one in an ol:Score of its own.", "cause": "A second X: line, or one below the music." },
    { "message": "One note cannot last <length>. Tie shorter ones together, such as <notes>.", "cause": "A length no single note has, such as C5 in eighths.", "fix": "<notes>" },
    { "message": "One note cannot last <length>. Tie shorter ones together.", "cause": "The same beside a '>' or '<', for notes struck together that have lengths of their own, or for a number that would take more than eight notes." },
    { "message": "One rest cannot last <length>. Write shorter ones, such as <rests>.", "cause": "A length no single rest has.", "fix": "<rests>" },
    { "message": "One rest cannot last <length>. Write shorter ones.", "cause": "The same beside a '>' or '<', or for a number that would take more than eight rests." },
    { "message": "One <kind> cannot last <length>. Write a tuplet, such as (3CDE.", "cause": "A note or rest of a length only a tuplet gives, such as C/3." },
    { "message": "One <kind> cannot last <length>. The shortest there is lasts 1/64.", "cause": "A note or rest shorter than a 64th." },
    { "message": "This rest takes whole bars. Write a bar line between it and what stands next to it.", "cause": "A 'Z' with a note or another rest in its bar.", "fix": "the rest with a bar line" },
    { "message": "This bar is <length> too long for <time> time.", "cause": "Notes that last longer than the time signature allows." },
    { "message": "This bar is <length> too short for <time> time.", "cause": "Notes that do not fill the bar, where a bar has to be full." },
    { "message": "This part is <length> too short for its bar.", "cause": "A part that ends before the longest one of its bar does, 'C8 & E4'. It is drawn and played as if rests filled it.", "fix": "its music with the rests behind it, unless a note of it is tied" },
    { "message": "<field> is neither drawn nor played in a second part. Write it in the first part of the bar.", "cause": "A label, a key, a time or a tempo behind an '&', such as 'C8 & E4 [K:G] F4'. A clef can stand there." },
    { "message": "The lines of the voices do not match. Begin a new line at the same bar in every voice.", "cause": "One voice begins a new line of music where another goes on. They are drawn and played bar beside bar all the same." },
    { "message": "<tuplet> takes the time of two notes here. For the time of three, write <tuplet>.", "cause": "A plain (5, (7 or (9 in 6/8, 9/8 or 12/8, where the bar is too short for just that reason.", "fix": "<tuplet>" },
    { "message": "\"<word>\" has no note above it.", "cause": "One word, or the last syllables of one, more than the line above has notes." },
    { "message": "\"<words>\" have no notes above them.", "cause": "Several words more than the line above has notes. More than six syllables end with '…'." },
    { "message": "Words need a line of music above them.", "cause": "A w: line before any music." }
  ]
}
````

### 8.2 Song schema (JSON Schema draft 2020-12)

A song as a structured object — `config` plus ordered `sections`. Validate
against this before serializing to notation, and every rule of §1–§5 that a
schema can carry is enforced for you.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://open-lyric.org/schema/song.schema.json",
  "title": "Open Lyric song",
  "description": "A song as a structured object, serializable to Open Lyric notation.",
  "type": "object",
  "required": ["config", "sections"],
  "additionalProperties": false,
  "properties": {
    "config": { "$ref": "#/$defs/config" },
    "sections": {
      "type": "array",
      "minItems": 1,
      "items": { "$ref": "#/$defs/section" },
      "description": "The fences of the document, in written order. Part names must be unique."
    }
  },
  "$defs": {
    "chordSymbol": {
      "type": "string",
      "pattern": "^[A-G](?:#|b)?(?:(?:maj|min|m|dim|aug)(?:2|4|5|6|7|9|11|13)?|sus(?:2|4)?|(?:add|no|omit)(?:2|4|5|6|7|9|11|13)|(?:2|4|5|6|7|9|11|13))?(?:\\/[A-G](?:#|b)?)?$",
      "examples": ["C", "Am", "Bm7", "Cadd9", "Gsus4", "Cmaj7", "D/F#"]
    },
    "sectionHeader": {
      "type": "string",
      "enum": [
        "Intro", "Verse", "Pre-Chorus", "Chorus", "Post-Chorus", "Final-Chorus",
        "Bridge", "Refrain", "Tag", "Note", "Instrumental", "Interlude",
        "Turnaround", "Outro", "Breakdown", "Vamp", "Solo", "Score"
      ]
    },
    "unnumberedHeader": {
      "type": "string",
      "enum": ["Intro", "Outro", "Vamp", "Final-Chorus"]
    },
    "localeTag": {
      "type": "string",
      "description": "One tag of the closed locale set enumerated in the grammar of section 8.1 under config.locales.values.",
      "pattern": "^[A-Za-z]{2,4}(?:-[A-Za-z0-9]{2,8}){0,2}$",
      "examples": ["en-US", "km-KH", "fr-FR", "zh-CN"]
    },
    "config": {
      "type": "object",
      "description": "The ol:Config fence.",
      "required": ["Title", "Structure"],
      "additionalProperties": false,
      "properties": {
        "Title": { "type": "string", "minLength": 1 },
        "Subtitle": { "type": "string" },
        "Description": {
          "type": "array",
          "items": { "type": "string" },
          "description": "One entry per line; lines after the first are written indented."
        },
        "Artist": { "type": "string", "minLength": 1 },
        "Lyricist": { "type": "string", "description": "Who wrote the words." },
        "Composer": { "type": "string", "description": "Who wrote the music." },
        "Translator": { "type": "string", "description": "Who translated the words." },
        "Copyright": { "type": "string", "minLength": 1 },
        "Publisher": { "type": "string", "description": "The rights holder." },
        "CCLI": { "type": "string", "pattern": "^[1-9]\\d{0,7}$", "examples": ["7068424"] },
        "Locales": {
          "type": "array",
          "items": { "$ref": "#/$defs/localeTag" },
          "uniqueItems": true,
          "description": "Serialized as one comma-separated line."
        },
        "Key": {
          "type": "string",
          "enum": [
            "C", "Db", "D", "Eb", "E", "F", "F#", "Gb", "G", "Ab", "A", "Bb", "B",
            "Am", "Bbm", "Bm", "Cm", "C#m", "Dm", "D#m", "Ebm", "Em", "Fm", "F#m",
            "Gm", "G#m"
          ]
        },
        "Capo": { "type": "string", "pattern": "^(?:[1-9]|1[01])$", "examples": ["2"] },
        "Tempo": { "type": "string", "pattern": "^[1-9]\\d*bpm$", "examples": ["68bpm", "120bpm"] },
        "Time": { "type": "string", "enum": ["4/4", "2/2", "2/4", "3/4", "3/8", "6/8", "9/8", "12/8"] },
        "Duration": { "type": "string", "pattern": "^\\d{1,2}:[0-5]\\d$", "examples": ["4:30"] },
        "Theme": { "type": "string" },
        "Structure": {
          "type": "string",
          "pattern": "^(?:(?:IS|TU|[IVNPCXFBLDRTASO])(?:[1-9]\\d*)?(?:x[1-9]\\d*)?)+$",
          "description": "Compact performance order. Codes are matched longest-first. Beyond this pattern: every token must name a declared section, no token may repeat the previous one, and only a numbered section may carry an index.",
          "examples": ["IV1x2CV1V2CO", "IV1PCXV2CO"]
        },
        "Score Notation": {
          "type": "array",
          "items": { "type": "string", "pattern": "^Score(?: [1-9]\\d*)?$" },
          "uniqueItems": true,
          "description": "The Score sections the song shows, in that order. Serialized as one comma-separated line.",
          "examples": [["Score 1", "Score 2"]]
        },
        "Genre": { "type": "string" },
        "Style": { "type": "string" },
        "Keywords": {
          "type": "array",
          "items": { "type": "string", "pattern": "^[^,]+$" },
          "description": "Serialized as one comma-separated line."
        },
        "Scripture": { "type": "string", "description": "Bible passages, separated by semicolons." },
        "Year": { "type": "string", "pattern": "^[1-9]\\d{3}$", "examples": ["2024"] },
        "Melody": { "type": "string", "description": "The tune the lyrics are sung to." },
        "Album": { "type": "string", "description": "The album the song appears on." },
        "Songbook": { "type": "string", "description": "The hymnal and the song's number in it." },
        "Version": {
          "anyOf": [
            { "type": "string", "pattern": "^(?:0|[1-9]\\d*)(?:\\.(?:0|[1-9]\\d*))*$" },
            { "type": "integer", "minimum": 0 }
          ],
          "examples": ["2.3.4", 1]
        },
        "Attachments": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^(?:(?:[A-Za-z][A-Za-z0-9+.-]*:\\/\\/\\S[^\\r\\n]*)|\\[[^\\]\\r\\n]+\\]\\((?:[A-Za-z][A-Za-z0-9+.-]*:\\/\\/\\S[^\\r\\n)]*)\\))$"
          },
          "description": "A bare URL or a Markdown link, one per line."
        },
        "Strumming Patterns": {
          "type": "array",
          "description": "One pattern per line, in reference order: {p: #1} is the first entry.",
          "items": {
            "type": "object",
            "required": ["pattern"],
            "additionalProperties": false,
            "properties": {
              "label": { "type": "string", "description": "Written above the pattern as a // comment line." },
              "pattern": {
                "type": "string",
                "pattern": "^[dDvVuU^xX1*+_.0\\-| \t]+$",
                "examples": ["d--u-- | d-u---"]
              }
            }
          }
        }
      }
    },
    "section": {
      "type": "object",
      "required": ["header", "lines"],
      "additionalProperties": false,
      "properties": {
        "header": { "$ref": "#/$defs/sectionHeader" },
        "index": {
          "type": "integer",
          "minimum": 1,
          "description": "Appended to the header to form the part name ('Verse 2'). Only for a section that allows numbering."
        },
        "lines": {
          "type": "array",
          "items": { "type": "string" },
          "description": "The fence body, one entry per line. A '//' line is a comment. An indented line under a lyric line is its translation. A Score holds ABC notation."
        }
      },
      "allOf": [
        {
          "if": { "properties": { "header": { "$ref": "#/$defs/unnumberedHeader" } }, "required": ["header"] },
          "then": { "not": { "required": ["index"] } }
        }
      ]
    }
  }
}
```

### 8.3 Rules a schema cannot carry

Validate these yourself; they are cross-references, not shapes.

1. Part names are unique across `sections`.
2. Every `Structure` token names a section the document declares. A `Score` has
   no code and is never named; `Score Notation` names the scores, and only ones
   the document declares.
3. No `Structure` token repeats the one before it — raise its repeat count.
4. Only a numbered section may carry an index, in `Structure` as in a header.
5. Body lines must satisfy the section's body rule (§2): lyric, progression,
   mixed, free text, or score.
6. `{p: #N}` must point at an existing `Strumming Patterns` entry.
