import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeProvider";
import type { AppColors } from "../../theme/colors";

export type TileTone = "orange" | "blue" | "green" | "amber" | "purple" | "teal" | "gray";

function toneMap(c: AppColors): Record<TileTone, { bg: string; fg: string }> {
  return {
    orange: { bg: c.orangeBg, fg: c.orange },
    blue: { bg: c.blueBg, fg: c.blueLight },
    green: { bg: c.greenBg, fg: c.green },
    amber: { bg: c.amberBg, fg: c.amber },
    purple: { bg: c.purpleBg, fg: c.purple },
    teal: { bg: c.tealBg, fg: c.teal },
    // Apple-style neutral: monochrome icon on a soft gray chip.
    gray: { bg: c.overlay2, fg: c.white },
  };
}

interface IconTileProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  tone?: TileTone;
  size?: number;
  style?: ViewStyle;
}

export function IconTile({ icon, tone = "orange", size = 32, style }: IconTileProps) {
  const { c } = useTheme();
  const t = toneMap(c)[tone];
  return (
    <View
      style={[
        styles.tile,
        { width: size, height: size, borderRadius: size / 4, backgroundColor: t.bg },
        style,
      ]}
    >
      <MaterialCommunityIcons name={icon} size={size * 0.5} color={t.fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: "center", justifyContent: "center" },
});
