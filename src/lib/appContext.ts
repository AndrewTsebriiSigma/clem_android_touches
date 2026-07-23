// Builds the read-only snapshot of the user's on-device data that the AI Coach
// is allowed to use as RAG context. Everything lives in AsyncStorage on-device.
import {
  getProfile,
  getCareer,
  getChallenge,
  getMatchPrep,
  getRoster,
  getLineup,
  computeStreak,
} from "../storage";

export interface CoachAppContext {
  profile: Record<string, unknown>;
  career: Record<string, unknown>;
  roster: { metadata: { team: string }; records: { name: string }[] } | null;
  lineup: { teamName: string; players: Record<string, string> } | null;
  challenge: { currentDay: number; completedDays: number[]; bestStreak: number } | null;
  matchPrep: Record<string, unknown>;
}

export async function buildAppContext(): Promise<CoachAppContext> {
  const [profile, career, challenge, matchPrep, roster, lineup] = await Promise.all([
    getProfile(),
    getCareer(),
    getChallenge(),
    getMatchPrep(),
    getRoster(),
    getLineup(),
  ]);

  const streak = computeStreak(challenge.completedDays);

  return {
    profile: profile as unknown as Record<string, unknown>,
    career: career as unknown as Record<string, unknown>,
    roster: {
      metadata: { team: lineup.teamName || profile.team || "" },
      records: roster.map((r) => ({ name: r.name })),
    },
    lineup: { teamName: lineup.teamName, players: lineup.players },
    challenge: {
      currentDay: challenge.currentDay,
      completedDays: challenge.completedDays,
      bestStreak: streak.best,
    },
    matchPrep: matchPrep as unknown as Record<string, unknown>,
  };
}
