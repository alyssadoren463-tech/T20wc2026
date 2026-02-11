
export enum MatchStatus {
  LIVE = 'LIVE',
  UPCOMING = 'UPCOMING',
  FINISHED = 'FINISHED'
}

export interface Team {
  name: string;
  shortName: string;
  flagUrl: string;
  score?: string;
  overs?: string;
  wickets?: number;
}

export interface Match {
  id: string;
  status: MatchStatus;
  team1: Team;
  team2: Team;
  venue: string;
  time: string;
  round: string;
  toss?: string;
  summary?: string;
}

export interface PlayerStats {
  id: string;
  name: string;
  runs?: number;
  balls?: number;
  fours?: number;
  sixes?: number;
  sr?: number;
  overs?: number;
  wickets?: number;
  maidens?: number;
  runsConceded?: number;
  econ?: number;
  imageUrl?: string;
  isStriker?: boolean;
}

export interface PlayerProfile {
  id: string;
  name: string;
  role: string;
  battingStyle: string;
  bowlingStyle: string;
  team: string;
  flagUrl: string;
  imageUrl: string;
  stats: {
    t20iMatches: number;
    totalRuns: number;
    highestScore: string;
    strikeRate: number;
    wickets?: number;
    bestBowling?: string;
  };
  highlights: string[];
}

export interface CommentaryItem {
  over: string;
  text: string;
  isBoundary?: boolean;
  isWicket?: boolean;
}