export type Foot = "left" | "right" | "";

export interface PlayerProfile {
  fullName: string;
  age: string;
  dob: string;
  placeOfBirth: string;
  country: string;
  email: string;
  phone: string;
  instagram: string;
  club: string;
  team: string;
  position: string; // squad number 1-11 or role
  activeFooter: Foot;
  favouriteTeam: string;
  favouritePlayer: string;
  level: string;
  division: string;
  photoUri: string;
}

export interface CareerStats {
  tch: number; // lifetime touches
  gls: number; // goals
  gms: number; // games
  sht: number; // shots on target
  tkl: number; // tackles
  pen: number; // penalties
  cor: number; // corners
  hdr: number; // headers
  thr: number; // throw-ins
  yc: number; // yellow cards
  rc: number; // red cards
  fk: number; // free kicks
  yrs: number; // years playing
  hrs: number; // hours trained
  ses: number; // total sessions
}

export interface TouchAction {
  name: string;
  icon: string;
  count: number;
}

export interface TouchSession {
  id: string;
  date: string;
  foot: Foot;
  positive: number;
  negative: number;
  total: number;
  actions: { name: string; count: number }[];
}

export interface ChallengeState {
  startDate: string | null;
  completedDays: number[];
  currentDay: number;
  bestStreak: number;
  reflections: Record<number, string>;
}

export interface MatchPrepState {
  match: {
    opponent: string;
    date: string;
    time: string;
    location: string;
    home: boolean;
  };
  checks: Record<string, boolean>;
  custom: string[]; // user-added tasks
  goal: string;
  mood: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  ts: number;
}

export interface Reflection {
  skills: string[];
  achievedGoal: string;
  whatToChange: string;
  whatLearned: string;
  ratings: Record<string, number>;
}

export type EvalRatings = Record<string, Record<string, number>>;

export interface RosterPlayer {
  id: string;
  name: string;
  grade: number; // 0 none, 1 poor, 2 avg, 3 good, 4 very good
  notes: string;
  slot?: string; // linked lineup position id (gk, lb, ...) — empty for bench/extra players
}

export interface LineupState {
  teamName: string;
  date: string;
  formation: string;
  players: Record<string, string>; // positionId -> name
}

export interface CoachInfo {
  name: string;
  surname: string;
  role: string;
  team: string;
  email: string;
  phone: string;
}

export interface CoachNote {
  coach: CoachInfo;
  liked: string;
  change: string;
  more: string;
  teach: string[];
  grades: { coach: number; assistant: number; trainer: number };
}

export interface AppSettings {
  notifications: boolean;
  theme: "dark" | "light";
}

export interface FooterCounts {
  left: number;
  right: number;
}
