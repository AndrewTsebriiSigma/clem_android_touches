import AsyncStorage from "@react-native-async-storage/async-storage";
import { LINEUP_433 } from "../lib/constants";
import type {
  AppSettings,
  CareerStats,
  ChallengeState,
  ChatMessage,
  CoachNote,
  EvalRatings,
  LineupState,
  MatchPrepState,
  PlayerProfile,
  Reflection,
  RosterPlayer,
  TouchSession,
} from "../types";

export const KEYS = {
  profile: "playerProfile",
  career: "playerCareerStats",
  sessions: "touchSessions",
  challenge: "touches_challenge_progress",
  matchPrep: "touches_matchday",
  ai: "touches_ai_history",
  reflection: "touches_reflection",
  evaluation: "playerEvaluation",
  roster: "playerAttendance",
  lineup: "footballFormation",
  coachNote: "coachNotes",
  settings: "touches_settings",
  footRegistered: "touches_foot_registered",
  serial: "touches_passport_serial",
  onboarded: "touches_onboarded",
} as const;

export async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function writeJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Failed to persist", key, e);
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/* ── Defaults ── */
export const emptyProfile: PlayerProfile = {
  fullName: "",
  age: "",
  dob: "",
  placeOfBirth: "",
  country: "",
  email: "",
  phone: "",
  instagram: "",
  club: "",
  team: "",
  position: "",
  activeFooter: "",
  favouriteTeam: "",
  favouritePlayer: "",
  level: "",
  division: "",
  photoUri: "",
};

export const emptyCareer: CareerStats = {
  tch: 0,
  gls: 0,
  gms: 0,
  sht: 0,
  tkl: 0,
  pen: 0,
  cor: 0,
  hdr: 0,
  thr: 0,
  yc: 0,
  rc: 0,
  fk: 0,
  yrs: 0,
  hrs: 0,
  ses: 0,
};

export const emptyChallenge: ChallengeState = {
  startDate: null,
  completedDays: [],
  currentDay: 1,
  bestStreak: 0,
  reflections: {},
};

export const emptyMatchPrep: MatchPrepState = {
  match: { opponent: "", date: "", time: "", location: "", home: true },
  checks: {},
  custom: [],
  goal: "",
  mood: "",
};

export const emptyReflection: Reflection = {
  skills: [],
  achievedGoal: "",
  whatToChange: "",
  whatLearned: "",
  ratings: {},
};

export const emptyCoachNote: CoachNote = {
  coach: { name: "", surname: "", role: "", team: "", email: "", phone: "" },
  liked: "",
  change: "",
  more: "",
  teach: [],
  grades: { coach: 10, assistant: 10, trainer: 10 },
};

export const emptyLineup: LineupState = {
  teamName: "",
  date: "",
  formation: "4-3-3",
  players: {},
};

export const defaultSettings: AppSettings = { notifications: true, theme: "dark" };

/* ── Domain helpers ── */
export const getProfile = () => readJSON<PlayerProfile>(KEYS.profile, emptyProfile);
export const saveProfile = (p: PlayerProfile) => writeJSON(KEYS.profile, p);

export const getCareer = () => readJSON<CareerStats>(KEYS.career, emptyCareer);
export const saveCareer = (c: CareerStats) => writeJSON(KEYS.career, c);

export const getSessions = () => readJSON<TouchSession[]>(KEYS.sessions, []);
export const saveSessions = (s: TouchSession[]) => writeJSON(KEYS.sessions, s);

export const getChallenge = () => readJSON<ChallengeState>(KEYS.challenge, emptyChallenge);
export const saveChallenge = (c: ChallengeState) => writeJSON(KEYS.challenge, c);

export const getMatchPrep = async (): Promise<MatchPrepState> => {
  const m = await readJSON<MatchPrepState>(KEYS.matchPrep, emptyMatchPrep);
  // Merge defaults so prep saved before `custom` existed doesn't crash the screen.
  return { ...emptyMatchPrep, ...m, custom: m.custom ?? [] };
};
export const saveMatchPrep = (m: MatchPrepState) => writeJSON(KEYS.matchPrep, m);

export const getAIHistory = () => readJSON<ChatMessage[]>(KEYS.ai, []);
export const saveAIHistory = (m: ChatMessage[]) => writeJSON(KEYS.ai, m.slice(-50));
export const clearAIHistory = () => writeJSON(KEYS.ai, []);

export const getReflection = () => readJSON<Reflection>(KEYS.reflection, emptyReflection);
export const saveReflection = (r: Reflection) => writeJSON(KEYS.reflection, r);

export const getEvaluation = () => readJSON<EvalRatings>(KEYS.evaluation, {});
export const saveEvaluation = (e: EvalRatings) => writeJSON(KEYS.evaluation, e);

export const getRoster = () => readJSON<RosterPlayer[]>(KEYS.roster, []);
export const saveRoster = (r: RosterPlayer[]) => writeJSON(KEYS.roster, r);

export const getLineup = () => readJSON<LineupState>(KEYS.lineup, emptyLineup);
export const saveLineup = (l: LineupState) => writeJSON(KEYS.lineup, l);

/* ── Roster ⇄ Lineup linking ────────────────────────────────────────────
   The roster and the starting lineup share one squad. Every lineup position
   (GK, LB, …) exists as a roster card, so a name typed on either page shows up
   on the other. The roster is the source of truth for player names; the lineup
   keeps its own team / date / formation but derives its names from the roster. */

// Ensure the roster contains exactly one card per lineup position (seeded empty),
// preserving any existing data and keeping bench/extra players at the end.
export function ensureRosterSlots(roster: RosterPlayer[]): RosterPlayer[] {
  const bySlot = new Map<string, RosterPlayer>();
  roster.forEach((p) => {
    if (p.slot) bySlot.set(p.slot, p);
  });
  const ordered: RosterPlayer[] = [];
  LINEUP_433.forEach((slot) => {
    const existing = bySlot.get(slot.id);
    ordered.push(existing ?? { id: `slot-${slot.id}`, name: "", grade: 0, notes: "", slot: slot.id });
  });
  roster.forEach((p) => {
    if (!p.slot) ordered.push(p);
  });
  return ordered;
}

// Derive the lineup name map (positionId -> name) from the roster.
export function lineupPlayersFromRoster(roster: RosterPlayer[]): Record<string, string> {
  const map: Record<string, string> = {};
  roster.forEach((p) => {
    if (p.slot && p.name.trim()) map[p.slot] = p.name;
  });
  return map;
}

// Persist the roster AND mirror its names into the lineup so both stay in sync.
export async function saveRosterSynced(roster: RosterPlayer[]): Promise<void> {
  await saveRoster(roster);
  const lineup = await getLineup();
  await saveLineup({ ...lineup, players: lineupPlayersFromRoster(roster) });
}

// Update a single lineup position name on BOTH the lineup and the roster.
export async function setStarterName(slotId: string, name: string): Promise<RosterPlayer[]> {
  const roster = ensureRosterSlots(await getRoster()).map((p) => (p.slot === slotId ? { ...p, name } : p));
  await saveRosterSynced(roster);
  return roster;
}

export const getCoachNote = async (): Promise<CoachNote> => {
  const n = await readJSON<CoachNote>(KEYS.coachNote, emptyCoachNote);
  // Merge defaults so notes saved before `coach` existed don't crash the screen.
  return {
    ...emptyCoachNote,
    ...n,
    coach: { ...emptyCoachNote.coach, ...(n as Partial<CoachNote>).coach },
    grades: { ...emptyCoachNote.grades, ...n.grades },
  };
};
export const saveCoachNote = (n: CoachNote) => writeJSON(KEYS.coachNote, n);

export const getSettings = () => readJSON<AppSettings>(KEYS.settings, defaultSettings);
export const saveSettings = (s: AppSettings) => writeJSON(KEYS.settings, s);

export function computeStreak(completedDays: number[]): { best: number; current: number } {
  if (!completedDays || completedDays.length === 0) return { best: 0, current: 0 };
  const sorted = [...completedDays].sort((a, b) => a - b);
  let streak = 1;
  let best = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1] + 1) {
      streak++;
      best = Math.max(best, streak);
    } else {
      streak = 1;
    }
  }
  let trailing = 1;
  for (let i = sorted.length - 1; i > 0; i--) {
    if (sorted[i] === sorted[i - 1] + 1) trailing++;
    else break;
  }
  return { best, current: trailing };
}

export async function getPassportSerial(): Promise<string> {
  const existing = await AsyncStorage.getItem(KEYS.serial);
  if (existing) return existing;
  const p = await getProfile();
  const year = new Date().getFullYear();
  const name = (p.fullName || "Player").trim();
  const initials =
    name
      .split(/\s+/)
      .map((w) => w.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2) || "PL";
  const serial = `FA-${year}-${initials}-001`;
  await AsyncStorage.setItem(KEYS.serial, serial);
  return serial;
}

export async function resetAllData(): Promise<void> {
  // Everything is wiped EXCEPT the Player Stats (career totals + passport serial),
  // which are designed to never reset.
  const preserve: string[] = [KEYS.career, KEYS.serial];
  const keys = Object.values(KEYS).filter((k) => !preserve.includes(k));
  try {
    await AsyncStorage.multiRemove(keys as string[]);
  } catch {
    /* ignore */
  }
}
