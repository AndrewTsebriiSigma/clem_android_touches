// TOUCHES design system colors — derived from the FA-TOUCHES-LOGOS redesign.
// Two palettes (dark / light) share the SAME keys so screens can switch at runtime
// via the theme provider. Brand + translucent tint tokens are intentionally shared
// because they read correctly on both backgrounds.

export type ThemeMode = "dark" | "light";

const brand = {
  // Brand
  orange: "#E84D1A",
  orangeBright: "#FF5C26",
  blue: "#1A8AE8",
  blueLight: "#5FA3EE",
  green: "#4DBA6F",
  pitch: "#1E7D3E",
  pitchDark: "#1A6B35",
  red: "#E24B4A",
  amber: "#F5B942",
  purple: "#9C96E8",
  teal: "#1D9E75",

  // Tinted backgrounds (icon chips etc.) — translucent, fine on both themes.
  orangeBg: "rgba(232,77,26,0.15)",
  orangeBgSoft: "rgba(232,77,26,0.08)",
  orangeBorder: "rgba(232,77,26,0.38)",
  blueBg: "rgba(26,138,232,0.14)",
  greenBg: "rgba(30,125,62,0.25)",
  greenBgSoft: "rgba(77,186,111,0.15)",
  amberBg: "rgba(239,159,39,0.14)",
  purpleBg: "rgba(127,119,221,0.14)",
  tealBg: "rgba(29,158,117,0.2)",
  redBg: "rgba(226,75,74,0.14)",
};

interface Brand {
  orange: string;
  orangeBright: string;
  blue: string;
  blueLight: string;
  green: string;
  pitch: string;
  pitchDark: string;
  red: string;
  amber: string;
  purple: string;
  teal: string;
  orangeBg: string;
  orangeBgSoft: string;
  orangeBorder: string;
  blueBg: string;
  greenBg: string;
  greenBgSoft: string;
  amberBg: string;
  purpleBg: string;
  tealBg: string;
  redBg: string;
}

export interface AppColors extends Brand {
  bg: string;
  card: string;
  card2: string;
  white: string;
  border: string;
  borderStrong: string;
  muted: string;
  faint: string;
  overlay: string;
  overlay2: string;
  inputBg: string;
  headerBg: string;
  navBg: string;
  placeholder: string;
  onHero: string;
}

export const darkColors: AppColors = {
  ...brand,

  // Surfaces
  bg: "#0D0D0D",
  card: "#181818",
  card2: "#202020",
  white: "#F4F4F4", // primary foreground/text

  // Lines / muted
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.18)",
  muted: "rgba(255,255,255,0.42)",
  faint: "rgba(255,255,255,0.18)",

  // Semantic overlays (readability-critical surfaces that used to be hard-coded white)
  overlay: "rgba(255,255,255,0.06)",
  overlay2: "rgba(255,255,255,0.12)",
  inputBg: "rgba(255,255,255,0.06)",
  headerBg: "rgba(13,13,13,0.97)",
  navBg: "rgba(13,13,13,0.98)",
  placeholder: "rgba(255,255,255,0.25)",
  onHero: "#F4F4F4", // text that sits on the dark-green hero / colored surfaces
};

export const lightColors: AppColors = {
  ...brand,

  // Surfaces — Apple-style light gray grouped background with white cards.
  bg: "#F2F2F7",
  card: "#FFFFFF",
  card2: "#E5E5EA",
  white: "#141414", // primary foreground/text (dark on light)

  // Lines / muted
  border: "rgba(0,0,0,0.10)",
  borderStrong: "rgba(0,0,0,0.20)",
  muted: "rgba(0,0,0,0.50)",
  faint: "rgba(0,0,0,0.18)",

  // Semantic overlays
  overlay: "rgba(0,0,0,0.04)",
  overlay2: "rgba(0,0,0,0.07)",
  inputBg: "rgba(0,0,0,0.04)",
  headerBg: "rgba(255,255,255,0.97)",
  navBg: "rgba(255,255,255,0.98)",
  placeholder: "rgba(0,0,0,0.30)",
  onHero: "#FFFFFF", // hero/passport keep light text on their colored gradients
};

export const palettes: Record<ThemeMode, AppColors> = {
  dark: darkColors,
  light: lightColors,
};

// Backwards-compatible default export (dark). Themed screens should prefer useTheme().
export const colors = darkColors;

export type ColorKey = keyof AppColors;
