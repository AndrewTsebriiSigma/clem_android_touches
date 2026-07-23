import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { AppSettings, CareerStats, FooterCounts, PlayerProfile } from "../types";
import {
  defaultSettings,
  emptyCareer,
  emptyProfile,
  getCareer,
  getProfile,
  getSettings,
  saveCareer as persistCareer,
  saveProfile as persistProfile,
  saveSettings as persistSettings,
} from "../storage";

// Community left/right registry. In production these two numbers come from the
// single backend endpoint described in the design brief (POST /api/register-foot,
// GET /api/footer-counts). For an offline-first V1 we seed plausible totals and
// fold in the player's own foot so the home tracker always renders.
const BASE_LEFT = 12847;
const BASE_RIGHT = 19203;

interface AppContextValue {
  ready: boolean;
  profile: PlayerProfile;
  career: CareerStats;
  settings: AppSettings;
  footerCounts: FooterCounts;
  saveProfile: (p: PlayerProfile) => Promise<void>;
  saveCareer: (c: CareerStats) => Promise<void>;
  saveSettings: (s: AppSettings) => Promise<void>;
  refresh: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<PlayerProfile>(emptyProfile);
  const [career, setCareer] = useState<CareerStats>(emptyCareer);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  const refresh = useCallback(async () => {
    const [p, c, s] = await Promise.all([getProfile(), getCareer(), getSettings()]);
    setProfile(p);
    setCareer(c);
    setSettings(s);
  }, []);

  useEffect(() => {
    refresh().finally(() => setReady(true));
  }, [refresh]);

  const saveProfile = useCallback(async (p: PlayerProfile) => {
    setProfile(p);
    await persistProfile(p);
  }, []);

  const saveCareer = useCallback(async (c: CareerStats) => {
    setCareer(c);
    await persistCareer(c);
  }, []);

  const saveSettings = useCallback(async (s: AppSettings) => {
    setSettings(s);
    await persistSettings(s);
  }, []);

  const footerCounts = useMemo<FooterCounts>(() => {
    const left = BASE_LEFT + (profile.activeFooter === "left" ? 1 : 0);
    const right = BASE_RIGHT + (profile.activeFooter === "right" ? 1 : 0);
    return { left, right };
  }, [profile.activeFooter]);

  const value = useMemo<AppContextValue>(
    () => ({ ready, profile, career, settings, footerCounts, saveProfile, saveCareer, saveSettings, refresh }),
    [ready, profile, career, settings, footerCounts, saveProfile, saveCareer, saveSettings, refresh],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function displayName(profile: PlayerProfile): string {
  return (profile.fullName || "Player").trim();
}

export function initial(profile: PlayerProfile): string {
  const n = displayName(profile);
  return n && n !== "Player" ? n.charAt(0).toUpperCase() : "?";
}
