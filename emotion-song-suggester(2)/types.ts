export interface Song {
  title: string;
  artist: string;
  youtubeSearchQuery: string;
  reason: string;
}

export interface AnalysisResult {
  emotion: string;
  justification: string;
  songs: Song[];
}

export type Language = 
  | 'any' 
  | 'english' 
  | 'tamil' 
  | 'hindi' 
  | 'french' 
  | 'telugu' 
  | 'malayalam' 
  | 'german';

export type Decade = 
  | 'any'
  | '2020s'
  | '2010s'
  | '2000s'
  | '1990s'
  | '1980s'
  | '1970s';