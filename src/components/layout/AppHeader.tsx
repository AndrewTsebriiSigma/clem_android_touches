import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "../ui/AppText";
import { Wordmark } from "../ui/Wordmark";
import { useApp, initial } from "../../context/AppProvider";

export function AppHeader() {
  const navigation = useNavigation<any>();
  const { c } = useTheme();
  const { profile } = useApp();
  const foot = profile.activeFooter;

  return (
    <View style={[styles.bar, { borderBottomColor: c.border, backgroundColor: c.headerBg }]}>
      <Wordmark size={20} />
      <View style={styles.right}>
        {foot ? (
          <View
            style={[
              styles.chip,
              foot === "left"
                ? { backgroundColor: c.orangeBg, borderColor: c.orangeBorder }
                : { backgroundColor: c.blueBg, borderColor: "rgba(26,138,232,0.38)" },
            ]}
          >
            <View style={[styles.dot, { backgroundColor: foot === "left" ? c.orange : c.blue }]} />
            <AppText
              variant="condensedBold"
              size={10}
              uppercase
              spacing={1}
              color={foot === "left" ? c.orange : c.blue}
            >
              {foot === "left" ? "Left" : "Right"}
            </AppText>
          </View>
        ) : null}
        <Pressable style={styles.iconBtn} onPress={() => navigation.navigate("Settings")} hitSlop={8}>
          <MaterialCommunityIcons name="cog-outline" size={18} color={c.muted} />
        </Pressable>
        <Pressable style={[styles.avatar, { backgroundColor: c.orange }]} onPress={() => navigation.navigate("Stats")}>
          {profile.photoUri ? (
            <Image source={{ uri: profile.photoUri }} style={styles.avatarImg} />
          ) : (
            <AppText variant="condensedBlack" size={13} color="#fff">
              {initial(profile)}
            </AppText>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
  },
  right: { flexDirection: "row", alignItems: "center", gap: 10 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  iconBtn: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  avatar: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  avatarImg: { width: 30, height: 30, borderRadius: 15 },
});
