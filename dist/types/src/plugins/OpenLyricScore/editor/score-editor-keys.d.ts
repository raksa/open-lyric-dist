import type { ScoreTextPoint } from '../../OpenLyric/domain/score/score-edit-text-places.js';
import type { ScorePitchMove } from '../../OpenLyric/domain/score/score-edit.js';
import type { ScoreEditorMode } from './ScoreEditorSession.js';
/**
 * The keys of the score editor: what each one asks for, apart from who does
 * it — and the list of them the editor shows. What a key does can be done
 * with a pointer too, so nothing here is the only way to anything.
 */
export type ScoreEditorAction = {
    type: 'mode';
    mode: ScoreEditorMode;
}
/** A note value by its place among them: `0` is a breve. */
 | {
    type: 'value';
    index: number;
} | {
    type: 'dot';
} | {
    type: 'double-dot';
} | {
    type: 'rest';
}
/** A note by its letter: `0` is C … `6` is B. */
 | {
    type: 'letter';
    letter: number;
    isAdded: boolean;
} | {
    type: 'pitch';
    move: ScorePitchMove;
} | {
    type: 'move';
    direction: 1 | -1;
    isExtending: boolean;
    byBar: boolean;
}
/** To the beginning (`-1`) or the end of the line, or of the whole voice. */
 | {
    type: 'edge';
    direction: 1 | -1;
    isExtending: boolean;
    isWhole: boolean;
}
/** To the next thing on the paper, whatever it is: a note, a word, a slur. */
 | {
    type: 'stop';
    direction: 1 | -1;
}
/** Have the slur or the ending that is selected begin later (`1`) or earlier. */
 | {
    type: 'span-start';
    direction: 1 | -1;
}
/** To the next beat, or the one before, also where no note begins on it. */
 | {
    type: 'beat';
    direction: 1 | -1;
}
/**
 * Move the selected notes to another part of the bar, or write in it: 0 is
 * the first.
 */
 | {
    type: 'part';
    part: number;
} | {
    type: 'accidental';
    alteration: number;
}
/** Twice as long (`1`), or half as long. */
 | {
    type: 'length';
    direction: 1 | -1;
}
/** What a button of the palettes does, by its id. */
 | {
    type: 'item';
    id: string;
} | {
    type: 'tie';
} | {
    type: 'slur';
} | {
    type: 'beam';
} | {
    type: 'grace';
} | {
    type: 'tuplet';
    count: number;
} | {
    type: 'clear';
}
/** Take back what was typed last; what is selected goes. */
 | {
    type: 'back';
}
/** Give the notes there are other pitches, one after the other. */
 | {
    type: 'repitch';
} | {
    type: 'insert-bar';
} | {
    type: 'remove-time';
} | {
    type: 'insert-time';
} | {
    type: 'undo';
} | {
    type: 'redo';
} | {
    type: 'select-all';
}
/** Take the voice above (`-1`) or below into the selection. */
 | {
    type: 'extend-voice';
    direction: 1 | -1;
}
/** Mean one of the notes struck together: the next one up (`1`), or down. */
 | {
    type: 'chord-note';
    direction: 1 | -1;
}
/** Select up to the note that is pressed next. */
 | {
    type: 'range';
} | {
    type: 'copy';
} | {
    type: 'cut';
} | {
    type: 'paste';
} | {
    type: 'repeat-notes';
} | {
    type: 'chord-symbol';
}
/** Search the palettes. */
 | {
    type: 'search';
}
/** To the next part of the popup, or the one before: toolbar, staves … */
 | {
    type: 'pane';
    direction: 1 | -1;
} | {
    type: 'play';
} | {
    type: 'stop-playing';
}
/** Write the score to the song and go on; the page saves the song. */
 | {
    type: 'save';
} | {
    type: 'apply';
} | {
    type: 'escape';
} | {
    type: 'zoom';
    direction: 1 | -1 | 0;
};
/** What of a key press tells which key it was. */
export interface ScoreEditorKey {
    /** What it writes, or its name. */
    key: string;
    /** Where it is on the keyboard, whatever it writes there. */
    code?: string;
    ctrlKey?: boolean;
    metaKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
}
/** The keys of the buttons in the palettes, as `aria-keyshortcuts` has them. */
export declare const SCORE_ITEM_KEYS: Readonly<Record<string, string>>;
/** Whether an action is meant again and again while its key is held. */
export declare const isScoreRepeating: ({ type }: ScoreEditorAction) => boolean;
/**
 * Where the arrows move a text by a note that is selected: a point to its side,
 * up or down, and farther with Shift held. `null` for any other key.
 */
export declare function readScoreTextMove(action: ScoreEditorAction): ScoreTextPoint | null;
/** Whether a key writes something, and with no other one held is typing. */
export declare const isScoreTyping: ({ key, ctrlKey, metaKey, altKey, }: ScoreEditorKey) => boolean;
/** Whether a key goes through a part of the page that scrolls by itself. */
export declare const isScoreScrolling: ({ key }: ScoreEditorKey) => boolean;
/** What a key asks for; `null` for a key the editor leaves alone. */
export declare function readScoreEditorKey(event: ScoreEditorKey): ScoreEditorAction | null;
/** A key of the list: what is pressed together, then what it does. */
export interface ScoreEditorShortcut {
    /** `Mod` stands for Ctrl, or for ⌘ on a Mac. */
    keys: readonly string[];
    label: string;
}
export declare const SCORE_EDITOR_SHORTCUTS: readonly ScoreEditorShortcut[];
/** A row of the list: keys, what the pointer does with them held, or both. */
export interface ScoreEditorHelpRow extends Partial<ScoreEditorShortcut> {
    gesture?: string;
    label: string;
}
/** The whole list, in groups by what one has at hand. */
export declare const SCORE_EDITOR_HELP: readonly {
    id: 'fingers' | 'mouse' | 'keyboard';
    name: string;
    rows: readonly ScoreEditorHelpRow[];
}[];
