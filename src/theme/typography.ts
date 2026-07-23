// The redesign uses Barlow / Barlow Condensed. We load these via expo-google-fonts.
// Keys map to the loaded font family names (see App.tsx font loading).
export const fonts = {
  // Body text
  body: "Barlow_400Regular",
  bodyMedium: "Barlow_500Medium",
  bodySemiBold: "Barlow_600SemiBold",
  // Condensed display (big titles, numbers)
  condensed: "BarlowCondensed_700Bold",
  condensedBold: "BarlowCondensed_800ExtraBold",
  condensedBlack: "BarlowCondensed_900Black",
} as const;

export const fontFallback = {
  body: "System",
  condensed: "System",
} as const;
