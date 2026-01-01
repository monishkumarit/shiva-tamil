
export interface Thirumurai {
  id: number;
  name: string;
  author: string;
  description: string;
}

export interface Pathigam {
  id: string;
  thirumuraiId: number;
  title: string;
  thalam: string;
  author: string;
  pan: string;
}

export interface VerseAnalysis {
  wordSplits: { word: string; meaning: string }[];
  modernTamilExplanation: string;
  specialSignificance: string[];
}

// Extended analysis for multi-verse Pathigams
export interface ExtendedVerseAnalysis extends VerseAnalysis {
  verseCount?: number;
  pathigamSummary?: string;
}

export interface Verse {
  id: string;
  pathigamId: string;
  originalText: string;
  audioUrl?: string;
  analysis?: VerseAnalysis;
}

export enum AppView {
  DIRECTORY = 'DIRECTORY',
  PATHIGAM_LIST = 'PATHIGAM_LIST',
  VERSE_DETAIL = 'VERSE_DETAIL',
  ADMIN = 'ADMIN'
}
