import { type ScoreTimeline } from './score-timeline.js';
/**
 * Where the music is after its score was edited. A time of the tune as it was
 * is led over by what is written there: the last note that has begun by then,
 * and that the edit left as it was, is found again, and the music is as many
 * beats behind it as before. So it stays in its bar when the tempo changes, or
 * when a bar in front of it is put in or taken out.
 */
/** A tune, and when what is written in it sounds. */
export interface TimedScore {
    tune: string;
    timeline: Pick<ScoreTimeline, 'places' | 'paces'>;
}
/** Leads the times of a tune over to the one it was edited to. */
export declare function createScoreTimeReader(before: TimedScore, after: TimedScore): (time: number) => number;
