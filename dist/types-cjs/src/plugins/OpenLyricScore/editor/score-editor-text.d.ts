/**
 * What the score editor says in words that are not on a button: its line of
 * status, its messages, and the questions it asks. They are in one place so
 * that the labels of a language plugin can be checked against all of them
 * ({@link listScoreEditorTexts}) — most are shown only when something happens.
 */
export declare const SCORE_EDITOR_TEXT: {
    readonly noEngraver: "The score editor could not load what it draws with.";
    readonly nothing: "Nothing selected";
    /** A letter typed, with no note there to take it. */
    readonly nothingSelected: "Choose the note to change first, or press N to write new ones.";
    /** To whoever sees the popup for the first time: how it is begun … */
    readonly howToBegin: "Press Write notes to begin.";
    /** … how notes are written where there is another voice to go to … */
    readonly howToWriteVoices: "Press on the staff, or type A to G. Alt+↑ or ↓ goes to the voice above or below.";
    /** … how notes are written, and how words are. */
    readonly howToWrite: "Press on the staff, or type A to G.";
    readonly howToSing: "A space goes on to the next note, and a hyphen parts a word. Enter or Escape ends the writing.";
    /** To whoever is told what has the keys, and does not see it: the staves. */
    readonly howToGo: "The arrows go from note to note, N writes notes, F6 goes on to the buttons, and Escape leaves.";
    readonly howToChord: "A space goes on to the next beat, and Tab to the next note. Enter or Escape ends the writing.";
    /** A finger slid on from a note at once, which scrolls the score. */
    readonly howToMove: "Hold the note a moment, then slide it.";
    readonly end: "End of the score";
    /** Writing notes, where a bar lacks time: what comes next goes there. */
    readonly endOfBar: "End of the bar";
    /** Writing notes: the accidental that waited for the next one is let go of. */
    readonly noAccidental: "No accidental";
    readonly rest: "Rest";
    /** A rest that only takes time: the score does not show it. */
    readonly hiddenRest: "Hidden rest";
    readonly slash: "Slash";
    readonly dividingLine: "Dividing line";
    readonly barLine: "Bar line";
    readonly dottedLine: "Dotted line";
    readonly graceNote: "Grace note";
    /** Over the clefs: where one goes that is chosen now. */
    readonly fromNote: "From the selected note on";
    /** The button that clears, by what it does now. */
    readonly toRests: "Turn into rests";
    readonly takeBack: "Take back the last note";
    readonly takeSign: "Take away the selected sign";
    /** While a chord is written: the one the arrow keys go to. */
    readonly chordNote: "One note of the chord";
    /** A switch by the keys and the times: they are set for this staff alone. */
    readonly onlyStaff: "Only this staff";
    readonly words: "Lyrics";
    readonly chord: "Chord symbol";
    /** What hangs on the selected note, where no button is called that. */
    readonly tie: "Tie";
    readonly slur: "Slur";
    readonly tuplet: "Tuplet";
    readonly ending: "Ending";
    readonly text: "Text";
    /** Something at a note no button puts there, and that has no name here. */
    readonly sign: "Sign";
    /** Writing words: the box is at the last note, or some found no note. */
    readonly lastNote: "There are no more notes.";
    readonly wordsLeft: "There are no more notes: the last words were left out.";
    readonly chordsLeft: "There are no more notes: the last chord symbols were left out.";
    /** Behind the last note there is, a bar was added to go on in. */
    readonly barAdded: "A bar was added at the end.";
    /** The score was applied, and the popup stays. */
    readonly written: "The score is in the song now.";
    /** The sound a score is played with did not come. */
    readonly noSound: "The sound could not be loaded. Check the connection, then try again.";
    /** Play was pressed for a score without a note or a rest. */
    readonly noMusic: "There is nothing to play yet.";
    /** Play was pressed for a score of drums alone. */
    readonly onlyDrums: "A percussion staff is drawn, and makes no sound.";
    readonly copied: "Copied.";
    /** Once the button for selecting up to a note is pressed. */
    readonly rangeStart: "Press the first note, then the last one.";
    readonly rangeEnd: "Press the last note: all up to it is selected.";
    /** Once a word, a chord symbol or a title is pressed on the staff … */
    readonly againOrGone: "Double-click it to change it. Delete takes it away.";
    /** … what a staff cannot be without, or something while notes are written … */
    readonly again: "Double-click it to change it.";
    /** … and a slur or a sign at a note, which says nothing to be changed. */
    readonly chosen: "Delete takes it away.";
    /** The same of an ending, and of a slur, whose ends the keys move. */
    readonly againOrLonger: "Double-click it to change it. Shift+← or → moves its end, Alt+Shift its beginning. Delete takes it away.";
    readonly chosenSpan: "Shift+← or → moves its end, Alt+Shift its beginning. Delete takes it away.";
    /** The same of a text by a note, which can be put anywhere … */
    readonly againOrMoved: "Double-click it to change it. Drag it, or press the arrows, to move it. Delete takes it away.";
    /** … and of one that was moved. */
    readonly placedText: "Double-click it to change it. Set, beside Text above, puts it back over the note. Delete takes it away.";
    /** Somebody tries to move what is no such text. */
    readonly staysInRow: "Chord symbols and words stay in their row. Only a text by a note can be moved.";
    /** A chord symbol was written that names no chord. */
    readonly noChord: "This is not read as a chord: it stays as it is when the song moves to another key.";
    /** Something asked for that is so already. */
    readonly unchanged: "Nothing to change here.";
    readonly grace: "The notes you write now are grace notes of this note.";
    /** While notes are written: a slur that goes on with them, and where it ends. */
    readonly slurring: "Every note you write now is under the slur. Press S to end it.";
    readonly slurEnds: "The slur ends at the note written last.";
    /** Parts were exchanged, and what goes on over a bar line took others along. */
    readonly partsFurther: "A slur, a tie or a hairpin goes on into other bars: the parts were exchanged there as well.";
    /** While a chord is written: an accidental went to the note added last. */
    readonly accidentalAdded: "It is on the marked note of the chord. Press it again to have it on the next note instead.";
    /** While notes are written over others, of which only the pitch changes. */
    readonly repitching: "The notes you write now give those that are there their pitch. How long they are stays.";
    /** Nothing in the palettes is called what is searched … */
    readonly nothingFound: "Nothing here is called that.";
    /** … and what to do about that. */
    readonly anyWords: "Any words can be written over a note, in Text above.";
    /** Over what a search found that is a button of the toolbar, or beside it. */
    readonly inToolbar: "In the toolbar";
    /** What only a key does is found there too, by these names. */
    readonly halfAsLong: "Half as long";
    readonly twiceAsLong: "Twice as long";
    /** Next to a problem there is one way to put right. */
    readonly fix: "Fix";
    readonly midiOn: "The MIDI keyboard is connected.";
    readonly midiNone: "No MIDI keyboard was found. Plug one in.";
    readonly midiRefused: "The browser did not let the editor use MIDI.";
    readonly gone: "This score is no longer in the song. Copy what you need from Source, then close.";
    /** To whoever reloads or closes the page with the popup's work unapplied. */
    readonly leaving: "The changes made here are not in the song yet. Apply them before you leave the page.";
    /** The popup is opened on what was done in it before and not applied. */
    readonly restored: "The changes that were not applied are here again. Undo takes them away.";
    /** The paper, where there is nothing to draw, and where it cannot be drawn. */
    readonly empty: "This score has no music yet.";
    readonly undrawn: "The score could not be drawn as it is written now. Undo the last change, or put it right in Source.";
};
/** How something is done that is told where it is done. */
export declare const SCORE_EDITOR_HINTS: {
    readonly anotherLine: "Shift+Enter begins another line.";
    readonly oneNote: "A ~ keeps two words on one note: of~the. On the staff, Ctrl+Space does.";
    readonly wordOnStaff: "Double-click a word on the staff to change it there. Escape leaves it as it was.";
};
/** A text of the editor in the words for fingers, where it has some. */
export declare const toScoreTouchText: (text: string) => string;
/** A question the editor asks before it does something that loses work. */
export interface ScoreEditorQuestion {
    title: string;
    text: string;
    /** The answer that goes on with it, and the one that does not. */
    yes: string;
    no: string;
}
export declare const SCORE_EDITOR_QUESTIONS: {
    /** Closing with changes that were not applied. */
    readonly unapplied: {
        readonly title: "Close without applying?";
        readonly text: "The changes made here are not in the song yet.";
        readonly yes: "Discard changes";
        readonly no: "Keep editing";
    };
    /** Applying over a score that was edited as text meanwhile. */
    readonly changed: {
        readonly title: "The score was changed in the text";
        readonly text: "It was edited there while this editor was open. Replace it with the score as it is here?";
        readonly yes: "Replace";
        readonly no: "Keep editing";
    };
};
/**
 * Where an event is, for the line of status: `Bar 3, beat 2`, or `Bar 3`. A
 * pickup has no number: `Pickup bar, beat 3`.
 */
export declare const formatScorePlace: (bar: number | null, beat: number | null) => string;
/** `Up to bar 3, beat 2`: where a slur ends that begins somewhere else. */
export declare const formatScoreUpTo: (bar: number | null, beat: number | null) => string;
/** `Next: note 2 of 3`: which note of a tuplet is written next. */
export declare const formatScoreNext: (at: number, count: number) => string;
/** `Voice 2`, or `Voice RH` for a voice that has a name. */
export declare const formatScoreVoice: (voice: string | number) => string;
/** `2 voices`: how many voices the selected notes are of. */
export declare const formatScoreVoices: (count: number) => string;
/** `5 selected`: how many notes and rests are, where it is more than one. */
export declare const formatScoreSelected: (count: number) => string;
/** `3 notes selected`: the same, where some are without the rest of their chord. */
export declare const formatScoreNotesSelected: (count: number) => string;
/** `Bars 1 to 4`: where they are, if it is not all one bar; `null` is a pickup. */
export declare const formatScoreBars: (first: number | null, last: number) => string;
/** `From bar 5 on`: where a key goes that is chosen now. */
export declare const formatScoreFrom: (bar: number) => string;
/** `2 grace notes`: how many there are in front of the selected note. */
export declare const formatScoreGraces: (count: number) => string;
/** `Set: Title of the score`: what the button next to a box sets. */
export declare const formatScoreSet: (name: string) => string;
/**
 * `4 found. Enter goes to the first: Trill.` What a search found, to whoever
 * does not see it; without a `first` there is nothing to go to.
 */
export declare const formatScoreFound: (count: number, first?: string) => string;
/** `Part 2`: one of the parts of a bar that sound at the same time. */
export declare const formatScorePart: (part: number) => string;
/** `1 problem`, `3 problems`: what the checker has to say about the score. */
export declare const formatScoreProblems: (count: number) => string;
/**
 * Every text the editor shows that is not there when it opens: messages,
 * refusals, questions, and one of each text that is built around a number.
 */
export declare function listScoreEditorTexts(): string[];
