import React from "react";
import { View, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "../ui/AppText";

// Shared brand footer rendered above the bottom nav on every screen.
export function FAFooter() {
  const { c } = useTheme();
  return (
    <View style={[styles.footer, { borderTopColor: c.border, backgroundColor: c.navBg }]}>
      <View style={[styles.logo, { backgroundColor: c.overlay, borderColor: c.borderStrong }]}>
        <MaterialCommunityIcons name="shield-star-outline" size={11} color={c.muted} />
      </View>
      <AppText variant="condensedBold" size={10} uppercase spacing={2} color={c.muted}>
        <AppText variant="condensedBlack" size={10} uppercase spacing={2} color={c.white}>
          FOOTBALLER{" "}
        </AppText>
        ATHLETICS
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderTopWidth: 0.5,
  },
  logo: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },
});
