import React, { createContext, useContext, useMemo } from "react";
import { useApp } from "../context/AppProvider";
import { palettes, type AppColors, type ThemeMode } from "./colors";

interface ThemeValue {
  mode: ThemeMode;
  c: AppColors;
  isDark: boolean;
  toggle: () => void;
  setMode: (m: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { settings, saveSettings } = useApp();
  const mode: ThemeMode = settings.theme === "light" ? "light" : "dark";

  const value = useMemo<ThemeValue>(
    () => ({
      mode,
      c: palettes[mode],
      isDark: mode === "dark",
      setMode: (m) => saveSettings({ ...settings, theme: m }),
      toggle: () => saveSettings({ ...settings, theme: mode === "dark" ? "light" : "dark" }),
    }),
    [mode, settings, saveSettings],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
