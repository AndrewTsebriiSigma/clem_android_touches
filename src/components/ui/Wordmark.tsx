import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "./AppText";

// Tightly-trimmed mark (whitespace removed) — see assets/touches-mark.png.
const MARK = require("../../../assets/touches-mark.png");

// TOUCHES brand lockup: tight logo mark + "Touches" wordmark beside it.
export function Wordmark({
  size = 20,
  showMark = true,
  showText = true,
}: {
  size?: number;
  showMark?: boolean;
  showText?: boolean;
}) {
  const { c } = useTheme();
  const badge = Math.round(size * 1.5);
  return (
    <View style={styles.row}>
      {showMark ? (
        // White badge keeps the black mark visible in dark & light; the mark fills
        // it edge-to-edge so there is no surrounding whitespace.
        <View style={[styles.badge, { width: badge, height: badge, borderRadius: badge / 2 }]}>
          <Image source={MARK} style={{ width: badge * 0.94, height: badge * 0.94 }} resizeMode="contain" />
        </View>
      ) : null}
      {showText ? (
        <AppText variant="condensedBlack" size={size} uppercase spacing={1} color={c.white} style={{ marginLeft: showMark ? 8 : 0 }}>
          Touches
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  badge: {
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
