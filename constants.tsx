
import { Match, MatchStatus, PlayerProfile, PlayerStats } from './types.ts';

export const COLORS = {
  primary: '#00175F',
  accent: '#E91E63',
  teal: '#00D4BD',
  dark: '#020617',
  glass: 'rgba(255, 255, 255, 0.05)'
};

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    status: MatchStatus.LIVE,
    team1: {
      name: 'India',
      shortName: 'IND',
      flagUrl: 'https://flagsapi.com/IN/flat/64.png',
      score: '154',
      wickets: 4,
      overs: '16.4'
    },
    team2: {
      name: 'Pakistan',
      shortName: 'PAK',
      flagUrl: 'https://flagsapi.com/PK/flat/64.png',
      score: '0',
      wickets: 0,
      overs: '0.0'
    },
    venue: 'Narendra Modi Stadium, Ahmedabad',
    time: 'Live Now',
    round: 'Group A',
    toss: 'Pakistan won the toss and elected to field',
    summary: 'India are cruising at 9.2 rpo'
  },
  {
    id: '2',
    status: MatchStatus.UPCOMING,
    team1: {
      name: 'Sri Lanka',
      shortName: 'SL',
      flagUrl: 'https://flagsapi.com/LK/flat/64.png'
    },
    team2: {
      name: 'Australia',
      shortName: 'AUS',
      flagUrl: 'https://flagsapi.com/AU/flat/64.png'
    },
    venue: 'R. Premadasa Stadium, Colombo',
    time: 'Tomorrow, 19:30 IST',
    round: 'Group B'
  },
  {
    id: '3',
    status: MatchStatus.FINISHED,
    team1: {
      name: 'South Africa',
      shortName: 'RSA',
      flagUrl: 'https://flagsapi.com/ZA/flat/64.png',
      score: '178',
      wickets: 6,
      overs: '20.0'
    },
    team2: {
      name: 'England',
      shortName: 'ENG',
      flagUrl: 'https://flagsapi.com/GB/flat/64.png',
      score: '182',
      wickets: 3,
      overs: '18.2'
    },
    venue: 'Wankhede Stadium, Mumbai',
    time: 'Ended yesterday',
    round: 'Group C',
    summary: 'England won by 7 wickets'
  }
];

export const MOCK_BATTERS: PlayerStats[] = [
  { 
    id: 'vk-18', 
    name: 'Virat Kohli', 
    runs: 74, 
    balls: 42, 
    fours: 6, 
    sixes: 3, 
    sr: 176.19, 
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Virat&backgroundColor=b6e3f4',
    isStriker: true
  },
  { 
    id: 'sky-63', 
    name: 'Suryakumar Yadav', 
    runs: 42, 
    balls: 20, 
    fours: 4, 
    sixes: 2, 
    sr: 210.00, 
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Surya&backgroundColor=ffdfbf',
    isStriker: false
  }
];

export const MOCK_PLAYER_PROFILES: Record<string, PlayerProfile> = {
  'vk-18': {
    id: 'vk-18',
    name: 'Virat Kohli',
    role: 'Top-order Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    team: 'India',
    flagUrl: 'https://flagsapi.com/IN/flat/64.png',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Virat&backgroundColor=b6e3f4',
    stats: {
      t20iMatches: 115,
      totalRuns: 4008,
      highestScore: '122*',
      strikeRate: 137.96
    },
    highlights: [
      'Highest run-getter in T20 World Cup history',
      'Most Man of the Tournament awards (2)',
      'Unbeaten 82* vs Pakistan in 2022 MCG masterclass'
    ]
  },
  'sky-63': {
    id: 'sky-63',
    name: 'Suryakumar Yadav',
    role: 'Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    team: 'India',
    flagUrl: 'https://flagsapi.com/IN/flat/64.png',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Surya&backgroundColor=ffdfbf',
    stats: {
      t20iMatches: 60,
      totalRuns: 2141,
      highestScore: '117',
      strikeRate: 171.55
    },
    highlights: [
      'Ranked World No. 1 T20I Batter for over a year',
      'Known for 360-degree strokeplay',
      'Fastest to 2000 T20I runs by balls faced'
    ]
  }
};

export const MOCK_BOWLERS = [
  { name: 'Shaheen Afridi', overs: 3.4, maidens: 0, runsConceded: 28, wickets: 2, econ: 7.64 },
  { name: 'Naseem Shah', overs: 4, maidens: 0, runsConceded: 32, wickets: 1, econ: 8.00 }
];
